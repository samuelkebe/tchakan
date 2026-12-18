package org.tchakan.domain.services.order;

import org.tchakan.domain.ddd.DomainService;
import org.tchakan.domain.exceptions.BadRequestException;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.exceptions.InvalidOrderStatusException;
import org.tchakan.domain.model.catalog.ProduitVariant;
import org.tchakan.domain.model.customer.Customer;
import org.tchakan.domain.model.inventory.StockMovement.MovementType;
import org.tchakan.domain.model.order.Order;
import org.tchakan.domain.model.order.Order.OrderStatus;
import org.tchakan.domain.model.order.OrderItem;
import org.tchakan.domain.ports.driven.catalog.ProduitVariantRepository;
import org.tchakan.domain.ports.driven.customer.CustomerRepository;
import org.tchakan.domain.ports.driven.order.OrderRepository;
import org.tchakan.domain.ports.driver.inventory.StockMovementPort;
import org.tchakan.domain.ports.driver.order.OrderConfirmationPort;
import org.tchakan.domain.ports.driver.order.OrderPort;
import org.tchakan.domain.requestmodel.inventory.StockMovementRequest;
import org.tchakan.domain.requestmodel.order.CreateOrderRequest;
import org.tchakan.domain.requestmodel.order.UpdateOrderStatusRequest;
import org.tchakan.domain.requestmodel.order.WebsiteOrderRequest;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@DomainService
public class OrderService implements OrderPort, OrderConfirmationPort {
    private static final DateTimeFormatter NUMBER_DATE = DateTimeFormatter.ofPattern("yyyyMMdd");

    private final OrderRepository orderRepository;
    private final CustomerRepository customerRepository;
    private final ProduitVariantRepository variantRepository;
    private final StockMovementPort stockMovements;

    public OrderService(OrderRepository orderRepository, CustomerRepository customerRepository,
                        ProduitVariantRepository variantRepository, StockMovementPort stockMovements) {
        this.orderRepository = orderRepository;
        this.customerRepository = customerRepository;
        this.variantRepository = variantRepository;
        this.stockMovements = stockMovements;
    }

    @Override
    public Order createOrder(CreateOrderRequest request) {
        Customer customer = customerRepository.findById(request.customerId())
                .orElseThrow(() -> new EntityNotFoundException("Client", request.customerId()));

        // Une même variante demandée deux fois devient une seule ligne.
        Map<Long, Integer> quantities = new LinkedHashMap<>();
        request.items().forEach(i -> quantities.merge(i.variantId(), i.quantity(), Integer::sum));

        Order order = new Order();
        order.setCustomer(customer);
        order.setCustomerNotes(request.customerNotes());
        order.setStatus(OrderStatus.PENDING_CONFIRMATION);
        order.setOrderDate(LocalDateTime.now());
        order.setOrderNumber(generateOrderNumber());
        quantities.forEach((variantId, quantity) -> {
            ProduitVariant variant = variantRepository.findById(variantId)
                    .orElseThrow(() -> new EntityNotFoundException("Variante", variantId));
            if (!variant.isAvailable()) {
                throw new BadRequestException(variant.getLabel() + " n'est pas disponible");
            }
            order.getItems().add(OrderItem.of(variant, quantity));
        });
        order.recalculateTotal();
        return orderRepository.save(order);
    }

    @Override
    public Order placeWebsiteOrder(WebsiteOrderRequest request) {
        String phone = request.phone().replaceAll("[\\s.\\-()]", "");
        Customer customer = customerRepository.findByPhone(phone).orElseGet(Customer::new);
        customer.setPhone(phone);
        customer.setName(request.fullName().trim());
        customer.setCity(request.city().trim());
        if (request.district() != null && !request.district().isBlank()) {
            customer.setDistrict(request.district().trim());
        }
        if (request.address() != null && !request.address().isBlank()) {
            customer.setAddress(request.address().trim());
        }
        Customer saved = customerRepository.save(customer);
        String notes = request.notes() == null || request.notes().isBlank() ? null : request.notes().trim();
        return createOrder(new CreateOrderRequest(saved.getId(), request.items(), notes));
    }

    @Override
    public Order confirmOrder(Long orderId) {
        Order order = getOrderById(orderId);
        if (!order.canBeConfirmed()) {
            throw new InvalidOrderStatusException(order.getStatus(), OrderStatus.CONFIRMED);
        }
        // Lève InsufficientStockException (et annule toute la transaction) si une ligne manque de stock.
        for (OrderItem item : order.getItems()) {
            stockMovements.createMovement(new StockMovementRequest(item.getVariant().getId(), MovementType.OUT,
                    item.getQuantity(), "Commande " + order.getOrderNumber() + " confirmée", order.getOrderNumber()));
        }
        order.setStatus(OrderStatus.CONFIRMED);
        order.setConfirmedAt(LocalDateTime.now());
        return orderRepository.save(order);
    }

    @Override
    public Order revertOrderConfirmation(Long orderId) {
        Order order = getOrderById(orderId);
        if (!order.isStockReserved() || !order.canBeCancelled()) {
            throw new InvalidOrderStatusException(order.getStatus(), OrderStatus.PENDING_CONFIRMATION);
        }
        restock(order, "Confirmation de la commande " + order.getOrderNumber() + " annulée");
        order.setStatus(OrderStatus.PENDING_CONFIRMATION);
        order.setConfirmedAt(null);
        return orderRepository.save(order);
    }

    @Override
    public Order updateOrderStatus(Long id, UpdateOrderStatusRequest request) {
        OrderStatus target = request.status();
        Order order = switch (target) {
            case CONFIRMED -> confirmOrder(id);
            case CANCELLED -> cancelOrder(id, null);
            case PENDING_CONFIRMATION -> revertOrderConfirmation(id);
            default -> advance(getOrderById(id), target);
        };
        if (request.adminNotes() != null) {
            order.setAdminNotes(request.adminNotes());
            order = orderRepository.save(order);
        }
        return order;
    }

    @Override
    public Order cancelOrder(Long id, String reason) {
        Order order = getOrderById(id);
        if (!order.canBeCancelled()) {
            throw new InvalidOrderStatusException(order.getStatus(), OrderStatus.CANCELLED);
        }
        if (order.isStockReserved()) {
            restock(order, "Commande " + order.getOrderNumber() + " annulée");
        }
        order.setStatus(OrderStatus.CANCELLED);
        order.setCancelledAt(LocalDateTime.now());
        order.setCancellationReason(reason);
        return orderRepository.save(order);
    }

    @Override
    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Commande", id));
    }

    @Override
    public Order getOrderByNumber(String orderNumber) {
        return orderRepository.findByOrderNumber(orderNumber)
                .orElseThrow(() -> new EntityNotFoundException("Commande", orderNumber));
    }

    @Override
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @Override
    public List<Order> getOrdersByStatus(OrderStatus status) {
        return orderRepository.findByStatus(status);
    }

    @Override
    public List<Order> getOrdersByCustomer(Long customerId) {
        return orderRepository.findByCustomerId(customerId);
    }

    @Override
    public List<Order> getOrdersByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        if (startDate.isAfter(endDate)) {
            throw new BadRequestException("La date de début doit précéder la date de fin");
        }
        return orderRepository.findByDateRange(startDate, endDate);
    }

    private Order advance(Order order, OrderStatus target) {
        if (!order.canAdvanceTo(target)) {
            throw new InvalidOrderStatusException(order.getStatus(), target);
        }
        order.setStatus(target);
        if (target == OrderStatus.SHIPPED) {
            order.setShippedAt(LocalDateTime.now());
        } else if (target == OrderStatus.DELIVERED) {
            order.setDeliveredAt(LocalDateTime.now());
        }
        return orderRepository.save(order);
    }

    private void restock(Order order, String reason) {
        for (OrderItem item : order.getItems()) {
            stockMovements.createMovement(new StockMovementRequest(item.getVariant().getId(), MovementType.RETURN,
                    item.getQuantity(), reason, order.getOrderNumber()));
        }
    }

    /** Numéro lisible et unique : CMD-20261218-4821. */
    private String generateOrderNumber() {
        String prefix = "CMD-" + LocalDate.now().format(NUMBER_DATE) + "-";
        for (int attempt = 0; attempt < 20; attempt++) {
            String candidate = prefix + ThreadLocalRandom.current().nextInt(1000, 10000);
            if (!orderRepository.existsByOrderNumber(candidate)) {
                return candidate;
            }
        }
        return prefix + System.currentTimeMillis();
    }
}
