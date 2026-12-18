package org.tchakan.adapters.driven.repository.order;

import org.springframework.data.jpa.repository.JpaRepository;
import org.tchakan.adapters.entities.LigneCommandeEntity;

public interface OrderItemJpaRepository extends JpaRepository<LigneCommandeEntity, Long> {
    boolean existsByVariant_Id(Long variantId);

    boolean existsByVariant_Product_Id(Long productId);
}
