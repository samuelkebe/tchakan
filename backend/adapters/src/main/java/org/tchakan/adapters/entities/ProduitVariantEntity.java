package org.tchakan.adapters.entities;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import org.tchakan.adapters.entities.shared.AuditedEntity;
import org.tchakan.domain.model.catalog.ProduitVariant;

import java.math.BigDecimal;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@Entity
@Table(name = "variantes_produit")
public class ProduitVariantEntity extends AuditedEntity {
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "produit_id", nullable = false)
    private ProduitEntity product;

    @Column(name = "taille", length = 50)
    private String size;

    @Column(name = "couleur", length = 50)
    private String color;

    @Column(name = "reference", unique = true, length = 100)
    private String reference;

    @Column(name = "prix_specifique", precision = 12, scale = 2)
    private BigDecimal priceOverride;

    @Column(name = "disponible", nullable = false)
    private boolean available;

    /** Le produit n'est référencé que par son id (la variante du domaine ne porte que productId). */
    public static ProduitVariantEntity toEntity(ProduitVariant variant) {
        return ProduitVariantEntity.builder()
                .id(variant.getId())
                .createdAt(variant.getCreatedAt())
                .updatedAt(variant.getUpdatedAt())
                .product(variant.getProductId() != null ? ProduitEntity.builder().id(variant.getProductId()).build() : null)
                .size(variant.getSize())
                .color(variant.getColor())
                .reference(variant.getReference())
                .priceOverride(variant.getPriceOverride())
                .available(variant.isAvailable())
                .build();
    }

    public ProduitVariant toDomain() {
        ProduitVariant variant = new ProduitVariant();
        variant.setId(getId());
        variant.setCreatedAt(getCreatedAt());
        variant.setUpdatedAt(getUpdatedAt());
        if (product != null) {
            variant.setProductId(product.getId());
            variant.setProductName(product.getName());
            variant.setProductPrice(product.getPrice());
        }
        variant.setSize(size);
        variant.setColor(color);
        variant.setReference(reference);
        variant.setPriceOverride(priceOverride);
        variant.setAvailable(available);
        return variant;
    }
}
