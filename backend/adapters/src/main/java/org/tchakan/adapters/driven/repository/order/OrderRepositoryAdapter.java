package org.tchakan.adapters.driven.repository.order;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.adapters.driven.repository.catalog.ProduitVariantJpaRepository;
import org.tchakan.adapters.driven.repository.customer.CustomerJpaRepository;
import org.tchakan.adapters.entities.CommandeEntity;
import org.tchakan.adapters.entities.LigneCommandeEntity;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.order.Order;
import org.tchakan.domain.model.order.OrderItem;
import org.tchakan.domain.ports.driven.order.OrderRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class OrderRepositoryAdapter implements OrderRepository {
    private final OrderJpaRepository orderJpa;
    private final CustomerJpaRepository customerJpa;
    private final ProduitVariantJpaRepository variantJpa;

    public OrderRepositoryAdapter(OrderJpaRepository orderJpa, CustomerJpaRepository customerJpa,
                                  ProduitVariantJpaRepository variantJpa) {
        this.orderJpa = orderJpa;
        this.customerJpa = customerJpa;
        this.variantJpa = variantJpa;
    }

    @Override
    public Order save(Order order) {
        return orderJpa.saveAndFlush(CommandeEntity.toEntity(order)).toDomain();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Order> findById(Long id) {
        return orderJpa.findById(id).map(CommandeEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Order> findByOrderNumber(String orderNumber) {
        return orderJpa.findByNumero(orderNumber).map(CommandeEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Order> findAll() {
        return orderJpa.findAllRecentesDabord().stream().map(CommandeEntity::toDomain).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Order> findByStatus(Order.OrderStatus status) {
        return orderJpa.findByStatus(status).stream().map(CommandeEntity::toDomain).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Order> findByCustomerId(Long customerId) {
        return orderJpa.findByClientId(customerId).stream().map(CommandeEntity::toDomain).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Order> findByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return orderJpa.findByPeriode(startDate, endDate).stream()
                .map(CommandeEntity::toDomain).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByOrderNumber(String orderNumber) {
        return orderJpa.existsByNumero(orderNumber);
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByCustomerId(Long customerId) {
        return orderJpa.existsByClient_Id(customerId);
    }

    @Override
    @Transactional(readOnly = true)
    public long countByStatus(Order.OrderStatus status) {
        return orderJpa.countByStatus(status);
    }
}
