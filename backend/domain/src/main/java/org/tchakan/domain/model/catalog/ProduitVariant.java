package org.tchakan.domain.model.catalog;

import org.tchakan.domain.model.shared.BaseEntity;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 * Déclinaison vendable d'un produit (couleur × taille). C'est la variante qui porte le stock
 * et qui figure dans les commandes. Le produit n'y est référencé que par son id, son nom et
 * son prix, pour éviter les cycles Produit ↔ Variante.
 */
public class ProduitVariant extends BaseEntity {
    private Long productId;
    private String productName;
    private BigDecimal productPrice;
    private String size;
    private String color;
    private String reference;
    /** Prix propre à la variante ; null = prix du produit. */
    private BigDecimal priceOverride;
    private boolean available = true;

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public BigDecimal getProductPrice() {
        return productPrice;
    }

    public void setProductPrice(BigDecimal productPrice) {
        this.productPrice = productPrice;
    }

    public String getSize() {
        return size;
    }

    public void setSize(String size) {
        this.size = size;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public String getReference() {
        return reference;
    }

    public void setReference(String reference) {
        this.reference = reference;
    }

    public BigDecimal getPriceOverride() {
        return priceOverride;
    }

    public void setPriceOverride(BigDecimal priceOverride) {
        this.priceOverride = priceOverride;
    }

    public boolean isAvailable() {
        return available;
    }

    public void setAvailable(boolean available) {
        this.available = available;
    }

    public BigDecimal getEffectivePrice() {
        return priceOverride != null ? priceOverride : productPrice;
    }

    /** Libellé lisible : « Casquette Vibe — Noir — Taille M ». */
    public String getLabel() {
        List<String> parts = new ArrayList<>();
        parts.add(productName != null ? productName : "Variante " + getId());
        if (color != null && !color.isBlank()) {
            parts.add(color);
        }
        if (size != null && !size.isBlank()) {
            parts.add("Taille " + size);
        }
        return String.join(" — ", parts);
    }
}
