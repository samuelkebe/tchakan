package org.tchakan.domain.ports.driven.inventory;

import org.tchakan.domain.model.inventory.StockMovement;

import java.time.LocalDateTime;
import java.util.List;

/** Les mouvements forment un historique : ils ne sont ni modifiés ni supprimés. */
public interface StockMovementRepository {
    StockMovement save(StockMovement movement);

    List<StockMovement> findByVariantId(Long variantId);

    List<StockMovement> findByOrderReference(String orderReference);

    List<StockMovement> findByDateRange(LocalDateTime startDate, LocalDateTime endDate);

    List<StockMovement> findAll();
}
