package org.tchakan.adapters.entities;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import org.tchakan.adapters.entities.shared.AuditedEntity;
import org.tchakan.domain.model.inventory.StockMovement;

import java.time.LocalDateTime;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@Entity
@Table(name = "mouvements_stock")
public class StockMouvementEntity extends AuditedEntity {
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "variante_id", nullable = false)
    private ProduitVariantEntity variant;

    @Enumerated(EnumType.STRING)
    @Column(name = "type", nullable = false, length = 20)
    private StockMovement.MovementType type;

    @Column(name = "quantite", nullable = false)
    private int quantite;

    @Column(name = "motif", columnDefinition = "TEXT")
    private String motif;

    @Column(name = "reference_commande", length = 50)
    private String reference_commande;

    @Column(name = "date_mouvement", nullable = false)
    private LocalDateTime date_mouvement;

    public static StockMouvementEntity toEntity(StockMovement movement) {
        return StockMouvementEntity.builder()
                .id(movement.getId())
                .createdAt(movement.getCreatedAt())
                .updatedAt(movement.getUpdatedAt())
                .variant(movement.getVariant() != null ? ProduitVariantEntity.toEntity(movement.getVariant()) : null)
                .type(movement.getType())
                .quantite(movement.getQuantity())
                .motif(movement.getReason())
                .reference_commande(movement.getOrderReference())
                .date_mouvement(movement.getMovementDate() != null ? movement.getMovementDate() : LocalDateTime.now())
                .build();
    }

    public StockMovement toDomain() {
        StockMovement movement = new StockMovement();
        movement.setId(getId());
        movement.setCreatedAt(getCreatedAt());
        movement.setUpdatedAt(getUpdatedAt());
        movement.setVariant(variant != null ? variant.toDomain() : null);
        movement.setType(type);
        movement.setQuantity(quantite);
        movement.setReason(motif);
        movement.setOrderReference(reference_commande);
        movement.setMovementDate(date_mouvement);
        return movement;
    }
}
