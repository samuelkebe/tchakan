package org.tchakan.domain.ports.driver.order;

import org.tchakan.domain.model.order.Order;
import org.tchakan.domain.requestmodel.order.CreateOrderRequest;
import org.tchakan.domain.requestmodel.order.UpdateOrderStatusRequest;

import java.time.LocalDateTime;
import java.util.List;

public interface OrderPort {
    Order createOrder(CreateOrderRequest request);

    Order getOrderById(Long id);

    Order getOrderByNumber(String orderNumber);

    List<Order> getAllOrders();

    List<Order> getOrdersByStatus(Order.OrderStatus status);

    List<Order> getOrdersByCustomer(Long customerId);

    List<Order> getOrdersByDateRange(LocalDateTime startDate, LocalDateTime endDate);

    Order updateOrderStatus(Long id, UpdateOrderStatusRequest request);

    Order cancelOrder(Long id, String reason);
}
