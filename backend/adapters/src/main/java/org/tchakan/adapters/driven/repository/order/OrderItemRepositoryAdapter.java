package org.tchakan.adapters.driven.repository.order;

import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.domain.ports.driven.order.OrderItemRepository;

@Repository
@Transactional(readOnly = true)
public class OrderItemRepositoryAdapter implements OrderItemRepository {
    private final OrderItemJpaRepository itemJpa;

    public OrderItemRepositoryAdapter(OrderItemJpaRepository itemJpa) {
        this.itemJpa = itemJpa;
    }

    @Override
    public boolean existsByVariantId(Long variantId) {
        return itemJpa.existsByVariant_Id(variantId);
    }

    @Override
    public boolean existsByProductId(Long productId) {
        return itemJpa.existsByVariant_Product_Id(productId);
    }
}
