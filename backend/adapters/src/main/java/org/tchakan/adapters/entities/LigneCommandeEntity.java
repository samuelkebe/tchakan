package org.tchakan.adapters.entities;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import org.tchakan.adapters.entities.shared.AuditedEntity;
import org.tchakan.domain.model.order.OrderItem;

import java.math.BigDecimal;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@Entity
@Table(name = "lignes_commande")
public class LigneCommandeEntity extends AuditedEntity {
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "commande_id", nullable = false)
    private CommandeEntity commande;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "variante_id", nullable = false)
    private ProduitVariantEntity variant;

    @Column(name = "quantite", nullable = false)
    private int quantite;

    @Column(name = "prix_unitaire", nullable = false, precision = 12, scale = 2)
    private BigDecimal prix_unitaire;

    @Column(name = "prix_total", nullable = false, precision = 12, scale = 2)
    private BigDecimal prix_total;

    /** La ligne est rattachée à sa commande (relation bidirectionnelle). */
    public static LigneCommandeEntity toEntity(OrderItem item, CommandeEntity commande) {
        return LigneCommandeEntity.builder()
                .id(item.getId())
                .createdAt(item.getCreatedAt())
                .updatedAt(item.getUpdatedAt())
                .commande(commande)
                .variant(item.getVariant() != null ? ProduitVariantEntity.toEntity(item.getVariant()) : null)
                .quantite(item.getQuantity())
                .prix_unitaire(item.getUnitPrice())
                .prix_total(item.getTotalPrice())
                .build();
    }

    public OrderItem toDomain() {
        OrderItem item = new OrderItem();
        item.setId(getId());
        item.setCreatedAt(getCreatedAt());
        item.setUpdatedAt(getUpdatedAt());
        item.setOrderId(commande != null ? commande.getId() : null);
        item.setVariant(variant != null ? variant.toDomain() : null);
        item.setQuantity(quantite);
        item.setUnitPrice(prix_unitaire);
        item.setTotalPrice(prix_total);
        return item;
    }
}
