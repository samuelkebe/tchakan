package org.tchakan.adapters.entities;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import org.tchakan.adapters.entities.shared.AuditedEntity;
import org.tchakan.domain.model.inventory.Stock;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@Entity
@Table(name = "stocks")
public class StockEntity extends AuditedEntity {
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "variante_id", nullable = false, unique = true)
    private ProduitVariantEntity variant;

    @Column(name = "quantite", nullable = false)
    private int quantite;

    @Column(name = "seuil_alerte", nullable = false)
    private int seuilAlerte;

    @Column(name = "quantite_reapprovisionnement", nullable = false)
    private int quantiteReapprovisionnement;

    public static StockEntity toEntity(Stock stock) {
        return StockEntity.builder()
                .id(stock.getId())
                .createdAt(stock.getCreatedAt())
                .updatedAt(stock.getUpdatedAt())
                .variant(stock.getVariant() != null ? ProduitVariantEntity.toEntity(stock.getVariant()) : null)
                .quantite(stock.getQuantity())
                .seuilAlerte(stock.getLowStockThreshold())
                .quantiteReapprovisionnement(stock.getReorderQuantity())
                .build();
    }

    public Stock toDomain() {
        Stock stock = new Stock();
        stock.setId(getId());
        stock.setCreatedAt(getCreatedAt());
        stock.setUpdatedAt(getUpdatedAt());
        stock.setVariant(variant != null ? variant.toDomain() : null);
        stock.setQuantity(quantite);
        stock.setLowStockThreshold(seuilAlerte);
        stock.setReorderQuantity(quantiteReapprovisionnement);
        return stock;
    }
}
