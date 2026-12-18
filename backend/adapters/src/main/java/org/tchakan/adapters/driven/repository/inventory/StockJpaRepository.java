package org.tchakan.adapters.driven.repository.inventory;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.tchakan.adapters.entities.StockEntity;

import java.util.List;
import java.util.Optional;

public interface StockJpaRepository extends JpaRepository<StockEntity, Long> {
    Optional<StockEntity> findByVariant_Id(Long variantId);

    @Query("SELECT s FROM StockEntity s WHERE s.quantite <= s.seuilAlerte ORDER BY s.quantite")
    List<StockEntity> findLowStock();

    @Query("SELECT s FROM StockEntity s WHERE s.quantite <= 0 ORDER BY s.id")
    List<StockEntity> findOutOfStock();
}
