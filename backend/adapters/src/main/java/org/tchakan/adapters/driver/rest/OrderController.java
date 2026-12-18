package org.tchakan.adapters.driver.rest;

import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.tchakan.domain.model.order.Order;
import org.tchakan.domain.ports.driver.order.OrderConfirmationPort;
import org.tchakan.domain.ports.driver.order.OrderPort;
import org.tchakan.domain.requestmodel.order.CancelOrderRequest;
import org.tchakan.domain.requestmodel.order.CreateOrderRequest;
import org.tchakan.domain.requestmodel.order.UpdateOrderStatusRequest;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {
    private final OrderPort orderPort;
    private final OrderConfirmationPort confirmationPort;

    public OrderController(OrderPort orderPort, OrderConfirmationPort confirmationPort) {
        this.orderPort = orderPort;
        this.confirmationPort = confirmationPort;
    }

    /** Filtrer par statut, par client, ou par période (from + to, format ISO). */
    @GetMapping
    @PreAuthorize("hasAuthority('CONSULTER_COMMANDES')")
    public List<Order> list(
            @RequestParam(required = false) Order.OrderStatus status,
            @RequestParam(required = false) Long customerId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to) {
        if (status != null) {
            return orderPort.getOrdersByStatus(status);
        }
        if (customerId != null) {
            return orderPort.getOrdersByCustomer(customerId);
        }
        if (from != null && to != null) {
            return orderPort.getOrdersByDateRange(from, to);
        }
        return orderPort.getAllOrders();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('CONSULTER_COMMANDES')")
    public Order get(@PathVariable Long id) {
        return orderPort.getOrderById(id);
    }

    @GetMapping("/by-number/{orderNumber}")
    @PreAuthorize("hasAuthority('CONSULTER_COMMANDES')")
    public Order getByNumber(@PathVariable String orderNumber) {
        return orderPort.getOrderByNumber(orderNumber);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('GERER_COMMANDES')")
    public Order create(@Valid @RequestBody CreateOrderRequest request) {
        return orderPort.createOrder(request);
    }

    /** Confirme la commande (validée avec le client) et décompte le stock. */
    @PostMapping("/{id}/confirm")
    @PreAuthorize("hasAuthority('GERER_COMMANDES')")
    public Order confirm(@PathVariable Long id) {
        return confirmationPort.confirmOrder(id);
    }

    @PostMapping("/{id}/revert-confirmation")
    @PreAuthorize("hasAuthority('GERER_COMMANDES')")
    public Order revertConfirmation(@PathVariable Long id) {
        return confirmationPort.revertOrderConfirmation(id);
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAuthority('GERER_COMMANDES')")
    public Order updateStatus(@PathVariable Long id, @Valid @RequestBody UpdateOrderStatusRequest request) {
        return orderPort.updateOrderStatus(id, request);
    }

    @PostMapping("/{id}/cancel")
    @PreAuthorize("hasAuthority('ANNULER_COMMANDES')")
    public Order cancel(@PathVariable Long id, @RequestBody(required = false) CancelOrderRequest request) {
        return orderPort.cancelOrder(id, request != null ? request.reason() : null);
    }
}
