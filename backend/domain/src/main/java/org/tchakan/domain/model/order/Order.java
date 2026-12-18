package org.tchakan.domain.model.order;

import org.tchakan.domain.model.customer.Customer;
import org.tchakan.domain.model.shared.BaseEntity;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.List;
import java.util.Set;

/**
 * Commande. Elle est créée « en attente de confirmation » (comme sur WhatsApp) ; le stock
 * n'est décompté qu'à la confirmation, et remis en stock si une commande confirmée est annulée.
 */
public class Order extends BaseEntity {
    private String orderNumber;
    private Customer customer;
    private OrderStatus status = OrderStatus.PENDING_CONFIRMATION;
    private BigDecimal totalAmount = BigDecimal.ZERO;
    private String customerNotes;
    private String adminNotes;
    private LocalDateTime orderDate;
    private LocalDateTime confirmedAt;
    private LocalDateTime shippedAt;
    private LocalDateTime deliveredAt;
    private LocalDateTime cancelledAt;
    private String cancellationReason;
    private List<OrderItem> items = new ArrayList<>();

    public enum OrderStatus {
        PENDING_CONFIRMATION,
        CONFIRMED,
        PROCESSING,
        READY,
        SHIPPED,
        DELIVERED,
        CANCELLED
    }

    /** Statuts dans lesquels le stock de la commande a été décompté. */
    private static final Set<OrderStatus> STOCK_RESERVED =
            EnumSet.of(OrderStatus.CONFIRMED, OrderStatus.PROCESSING, OrderStatus.READY,
                    OrderStatus.SHIPPED, OrderStatus.DELIVERED);

    public boolean canBeConfirmed() {
        return status == OrderStatus.PENDING_CONFIRMATION;
    }

    /** Une commande peut être annulée tant qu'elle n'est pas expédiée. */
    public boolean canBeCancelled() {
        return status == OrderStatus.PENDING_CONFIRMATION || status == OrderStatus.CONFIRMED
                || status == OrderStatus.PROCESSING || status == OrderStatus.READY;
    }

    public boolean isStockReserved() {
        return STOCK_RESERVED.contains(status);
    }

    /** Étape suivante de la préparation : CONFIRMED → PROCESSING → READY → SHIPPED → DELIVERED. */
    public boolean canAdvanceTo(OrderStatus target) {
        return switch (status) {
            case CONFIRMED -> target == OrderStatus.PROCESSING || target == OrderStatus.READY
                    || target == OrderStatus.SHIPPED;
            case PROCESSING -> target == OrderStatus.READY || target == OrderStatus.SHIPPED;
            case READY -> target == OrderStatus.SHIPPED;
            case SHIPPED -> target == OrderStatus.DELIVERED;
            default -> false;
        };
    }

    public void recalculateTotal() {
        totalAmount = items.stream()
                .map(OrderItem::getTotalPrice)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    public String getOrderNumber() {
        return orderNumber;
    }

    public void setOrderNumber(String orderNumber) {
        this.orderNumber = orderNumber;
    }

    public Customer getCustomer() {
        return customer;
    }

    public void setCustomer(Customer customer) {
        this.customer = customer;
    }

    public OrderStatus getStatus() {
        return status;
    }

    public void setStatus(OrderStatus status) {
        this.status = status;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(BigDecimal totalAmount) {
        this.totalAmount = totalAmount;
    }

    public String getCustomerNotes() {
        return customerNotes;
    }

    public void setCustomerNotes(String customerNotes) {
        this.customerNotes = customerNotes;
    }

    public String getAdminNotes() {
        return adminNotes;
    }

    public void setAdminNotes(String adminNotes) {
        this.adminNotes = adminNotes;
    }

    public LocalDateTime getOrderDate() {
        return orderDate;
    }

    public void setOrderDate(LocalDateTime orderDate) {
        this.orderDate = orderDate;
    }

    public LocalDateTime getConfirmedAt() {
        return confirmedAt;
    }

    public void setConfirmedAt(LocalDateTime confirmedAt) {
        this.confirmedAt = confirmedAt;
    }

    public LocalDateTime getShippedAt() {
        return shippedAt;
    }

    public void setShippedAt(LocalDateTime shippedAt) {
        this.shippedAt = shippedAt;
    }

    public LocalDateTime getDeliveredAt() {
        return deliveredAt;
    }

    public void setDeliveredAt(LocalDateTime deliveredAt) {
        this.deliveredAt = deliveredAt;
    }

    public LocalDateTime getCancelledAt() {
        return cancelledAt;
    }

    public void setCancelledAt(LocalDateTime cancelledAt) {
        this.cancelledAt = cancelledAt;
    }

    public String getCancellationReason() {
        return cancellationReason;
    }

    public void setCancellationReason(String cancellationReason) {
        this.cancellationReason = cancellationReason;
    }

    public List<OrderItem> getItems() {
        return items;
    }

    public void setItems(List<OrderItem> items) {
        this.items = items != null ? items : new ArrayList<>();
    }
}
