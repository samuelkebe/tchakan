package org.tchakan.adapters.driven.repository.catalog;

import org.springframework.data.jpa.repository.JpaRepository;
import org.tchakan.adapters.entities.CategoryEntity;

import java.util.List;
import java.util.Optional;

public interface CategorieJpaRepository extends JpaRepository<CategoryEntity, Long> {
    Optional<CategoryEntity> findBySlug(String slug);

    boolean existsBySlug(String slug);

    List<CategoryEntity> findByActiveTrueOrderByNameAsc();
}
