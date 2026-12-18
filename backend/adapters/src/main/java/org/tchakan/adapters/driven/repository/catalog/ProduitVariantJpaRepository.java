package org.tchakan.adapters.driven.repository.catalog;

import org.springframework.data.jpa.repository.JpaRepository;
import org.tchakan.adapters.entities.ProduitVariantEntity;

import java.util.List;

public interface ProduitVariantJpaRepository extends JpaRepository<ProduitVariantEntity, Long> {
    List<ProduitVariantEntity> findByProduct_IdOrderByIdAsc(Long productId);

    boolean existsByReference(String reference);
}
