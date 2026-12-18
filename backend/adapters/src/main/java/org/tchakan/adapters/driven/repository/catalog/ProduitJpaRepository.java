package org.tchakan.adapters.driven.repository.catalog;

import org.springframework.data.jpa.repository.JpaRepository;
import org.tchakan.adapters.entities.ProduitEntity;

import java.util.List;
import java.util.Optional;

public interface ProduitJpaRepository extends JpaRepository<ProduitEntity, Long> {
    Optional<ProduitEntity> findBySlug(String slug);

    boolean existsBySlug(String slug);

    boolean existsByReference(String reference);

    List<ProduitEntity> findByCategory_IdOrderByNameAsc(Long categoryId);

    List<ProduitEntity> findByAvailableTrueOrderByNameAsc();
}
