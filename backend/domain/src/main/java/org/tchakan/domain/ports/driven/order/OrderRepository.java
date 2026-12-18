package org.tchakan.domain.ports.driven.order;

import org.tchakan.domain.model.order.Order;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface OrderRepository {
    /** Enregistre la commande et ses lignes. */
    Order save(Order order);

    Optional<Order> findById(Long id);

    Optional<Order> findByOrderNumber(String orderNumber);

    List<Order> findAll();

    List<Order> findByStatus(Order.OrderStatus status);

    List<Order> findByCustomerId(Long customerId);

    List<Order> findByDateRange(LocalDateTime startDate, LocalDateTime endDate);

    boolean existsByOrderNumber(String orderNumber);

    boolean existsByCustomerId(Long customerId);

    long countByStatus(Order.OrderStatus status);
}
