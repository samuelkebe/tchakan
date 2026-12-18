package org.tchakan.domain.model.inventory;

import org.tchakan.domain.exceptions.BadRequestException;
import org.tchakan.domain.exceptions.InsufficientStockException;
import org.tchakan.domain.model.catalog.ProduitVariant;
import org.tchakan.domain.model.shared.BaseEntity;

/** Quantité en stock d'une variante (une ligne de stock par variante). */
public class Stock extends BaseEntity {
    private ProduitVariant variant;
    private int quantity;
    private int lowStockThreshold = 5;
    private int reorderQuantity = 20;

    public ProduitVariant getVariant() {
        return variant;
    }

    public void setVariant(ProduitVariant variant) {
        this.variant = variant;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public int getLowStockThreshold() {
        return lowStockThreshold;
    }

    public void setLowStockThreshold(int lowStockThreshold) {
        this.lowStockThreshold = lowStockThreshold;
    }

    public int getReorderQuantity() {
        return reorderQuantity;
    }

    public void setReorderQuantity(int reorderQuantity) {
        this.reorderQuantity = reorderQuantity;
    }

    public boolean isLowStock() {
        return quantity <= lowStockThreshold;
    }

    public boolean isOutOfStock() {
        return quantity <= 0;
    }

    public boolean hasSufficientStock(int requestedQuantity) {
        return quantity >= requestedQuantity;
    }

    public void add(int amount) {
        if (amount <= 0) {
            throw new BadRequestException("La quantité ajoutée doit être positive");
        }
        quantity += amount;
    }

    public void remove(int amount) {
        if (amount <= 0) {
            throw new BadRequestException("La quantité retirée doit être positive");
        }
        if (!hasSufficientStock(amount)) {
            throw new InsufficientStockException(variant != null ? variant.getLabel() : "la variante", amount, quantity);
        }
        quantity -= amount;
    }
}
