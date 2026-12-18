package org.tchakan.domain.ports.driver.inventory;

import org.tchakan.domain.model.inventory.StockMovement;
import org.tchakan.domain.requestmodel.inventory.StockMovementRequest;

import java.time.LocalDateTime;
import java.util.List;

/** Toute variation de stock passe par un mouvement, qui met le stock à jour et l'historise. */
public interface StockMovementPort {
    StockMovement createMovement(StockMovementRequest request);

    List<StockMovement> getMovementsByVariant(Long variantId);

    List<StockMovement> getMovementsByOrderReference(String orderReference);

    List<StockMovement> getMovementsByDateRange(LocalDateTime startDate, LocalDateTime endDate);

    List<StockMovement> getAllMovements();
}
