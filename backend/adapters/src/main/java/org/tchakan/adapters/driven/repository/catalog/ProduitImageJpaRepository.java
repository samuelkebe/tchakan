package org.tchakan.adapters.driven.repository.catalog;

import org.springframework.data.jpa.repository.JpaRepository;
import org.tchakan.adapters.entities.ProduitImageEntity;

import java.util.List;

public interface ProduitImageJpaRepository extends JpaRepository<ProduitImageEntity, Long> {
    List<ProduitImageEntity> findByProduct_IdOrderByDisplayOrderAscIdAsc(Long productId);
}
