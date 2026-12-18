package org.tchakan.domain.model.inventory;

import org.tchakan.domain.model.catalog.ProduitVariant;
import org.tchakan.domain.model.shared.BaseEntity;

import java.time.LocalDateTime;

/**
 * Historique du stock. La quantité est signée : positive pour une entrée, négative pour une
 * sortie ; pour un ajustement (inventaire), c'est l'écart entre l'ancien et le nouveau stock.
 */
public class StockMovement extends BaseEntity {
    private ProduitVariant variant;
    private MovementType type;
    private int quantity;
    private String reason;
    private String orderReference;
    private LocalDateTime movementDate;

    public enum MovementType {
        /** Réception de marchandise. */
        IN,
        /** Sortie (commande confirmée, perte…). */
        OUT,
        /** Correction après inventaire : fixe la quantité réelle. */
        ADJUSTMENT,
        /** Retour client ou annulation d'une commande confirmée. */
        RETURN
    }

    public ProduitVariant getVariant() {
        return variant;
    }

    public void setVariant(ProduitVariant variant) {
        this.variant = variant;
    }

    public MovementType getType() {
        return type;
    }

    public void setType(MovementType type) {
        this.type = type;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public String getOrderReference() {
        return orderReference;
    }

    public void setOrderReference(String orderReference) {
        this.orderReference = orderReference;
    }

    public LocalDateTime getMovementDate() {
        return movementDate;
    }

    public void setMovementDate(LocalDateTime movementDate) {
        this.movementDate = movementDate;
    }
}
