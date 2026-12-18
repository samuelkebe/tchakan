package org.tchakan.domain.model.order;

import org.tchakan.domain.model.catalog.ProduitVariant;
import org.tchakan.domain.model.shared.BaseEntity;

import java.math.BigDecimal;

/** Ligne de commande : le prix est figé au moment de la commande. */
public class OrderItem extends BaseEntity {
    private Long orderId;
    private ProduitVariant variant;
    private int quantity;
    private BigDecimal unitPrice;
    private BigDecimal totalPrice;

    public static OrderItem of(ProduitVariant variant, int quantity) {
        OrderItem item = new OrderItem();
        item.setVariant(variant);
        item.setQuantity(quantity);
        item.setUnitPrice(variant.getEffectivePrice());
        item.setTotalPrice(variant.getEffectivePrice().multiply(BigDecimal.valueOf(quantity)));
        return item;
    }

    public Long getOrderId() {
        return orderId;
    }

    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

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

    public BigDecimal getUnitPrice() {
        return unitPrice;
    }

    public void setUnitPrice(BigDecimal unitPrice) {
        this.unitPrice = unitPrice;
    }

    public BigDecimal getTotalPrice() {
        return totalPrice;
    }

    public void setTotalPrice(BigDecimal totalPrice) {
        this.totalPrice = totalPrice;
    }
}
