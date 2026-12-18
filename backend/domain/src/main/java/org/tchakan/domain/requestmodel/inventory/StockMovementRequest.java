package org.tchakan.domain.requestmodel.inventory;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import org.tchakan.domain.model.inventory.StockMovement.MovementType;

/**
 * IN et RETURN ajoutent la quantité, OUT la retire, ADJUSTMENT la fixe (inventaire).
 */
public record StockMovementRequest(
        @NotNull Long variantId,
        @NotNull MovementType type,
        @NotNull @PositiveOrZero Integer quantity,
        String reason,
        @Size(max = 50) String orderReference) {
}
