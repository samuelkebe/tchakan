package org.tchakan.domain.services.order;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.tchakan.domain.exceptions.BadRequestException;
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
import org.tchakan.domain.requestmodel.inventory.StockMovementRequest;
import org.tchakan.domain.requestmodel.order.CreateOrderRequest;
import org.tchakan.domain.requestmodel.order.UpdateOrderStatusRequest;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {
    @Mock OrderRepository orderRepository;
    @Mock CustomerRepository customerRepository;
    @Mock ProduitVariantRepository variantRepository;
    @Mock StockMovementPort stockMovements;

    OrderService service;
    ProduitVariant cap;

    @BeforeEach
    void setUp() {
        service = new OrderService(orderRepository, customerRepository, variantRepository, stockMovements);
        cap = new ProduitVariant();
        cap.setId(1L);
        cap.setProductName("Casquette Vibe");
        cap.setProductPrice(new BigDecimal("10000"));
        cap.setAvailable(true);
    }

    @Test
    void createOrderUsesCatalogPricesAndMergesDuplicateLines() {
        Customer customer = new Customer();
        customer.setId(5L);
        when(customerRepository.findById(5L)).thenReturn(Optional.of(customer));
        when(variantRepository.findById(1L)).thenReturn(Optional.of(cap));
        when(orderRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        Order order = service.createOrder(new CreateOrderRequest(5L, List.of(
                new CreateOrderRequest.Item(1L, 2), new CreateOrderRequest.Item(1L, 1)), null));

        assertEquals(1, order.getItems().size());
        assertEquals(3, order.getItems().get(0).getQuantity());
        assertEquals(new BigDecimal("30000"), order.getTotalAmount());
        assertEquals(OrderStatus.PENDING_CONFIRMATION, order.getStatus());
        assertNotNull(order.getOrderNumber());
        verify(stockMovements, never()).createMovement(any());
    }

    @Test
    void createOrderRejectsUnavailableVariant() {
        cap.setAvailable(false);
        when(customerRepository.findById(5L)).thenReturn(Optional.of(new Customer()));
        when(variantRepository.findById(1L)).thenReturn(Optional.of(cap));

        assertThrows(BadRequestException.class, () -> service.createOrder(
                new CreateOrderRequest(5L, List.of(new CreateOrderRequest.Item(1L, 1)), null)));
    }

    @Test
    void confirmingDecrementsStockThroughOutMovements() {
        Order order = pendingOrder();
        when(orderRepository.findById(9L)).thenReturn(Optional.of(order));
        when(orderRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        Order confirmed = service.confirmOrder(9L);

        ArgumentCaptor<StockMovementRequest> captor = ArgumentCaptor.forClass(StockMovementRequest.class);
        verify(stockMovements).createMovement(captor.capture());
        assertEquals(MovementType.OUT, captor.getValue().type());
        assertEquals(2, captor.getValue().quantity());
        assertEquals("CMD-TEST", captor.getValue().orderReference());
        assertEquals(OrderStatus.CONFIRMED, confirmed.getStatus());
        assertNotNull(confirmed.getConfirmedAt());
    }

    @Test
    void cancellingAConfirmedOrderRestocks() {
        Order order = pendingOrder();
        order.setStatus(OrderStatus.CONFIRMED);
        when(orderRepository.findById(9L)).thenReturn(Optional.of(order));
        when(orderRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        Order cancelled = service.cancelOrder(9L, "Client injoignable");

        ArgumentCaptor<StockMovementRequest> captor = ArgumentCaptor.forClass(StockMovementRequest.class);
        verify(stockMovements).createMovement(captor.capture());
        assertEquals(MovementType.RETURN, captor.getValue().type());
        assertEquals(OrderStatus.CANCELLED, cancelled.getStatus());
        assertEquals("Client injoignable", cancelled.getCancellationReason());
    }

    @Test
    void cancellingAPendingOrderDoesNotTouchStock() {
        when(orderRepository.findById(9L)).thenReturn(Optional.of(pendingOrder()));
        when(orderRepository.save(any())).thenAnswer(i -> i.getArgument(0));

        service.cancelOrder(9L, null);

        verify(stockMovements, never()).createMovement(any());
    }

    @Test
    void statusCannotSkipConfirmation() {
        when(orderRepository.findById(9L)).thenReturn(Optional.of(pendingOrder()));

        assertThrows(InvalidOrderStatusException.class,
                () -> service.updateOrderStatus(9L, new UpdateOrderStatusRequest(OrderStatus.SHIPPED, null)));
        verify(orderRepository, times(0)).save(any());
    }

    private Order pendingOrder() {
        Order order = new Order();
        order.setId(9L);
        order.setOrderNumber("CMD-TEST");
        order.getItems().add(OrderItem.of(cap, 2));
        order.recalculateTotal();
        return order;
    }
}
