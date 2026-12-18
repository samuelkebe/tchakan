package org.tchakan.adapters.entities;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import org.tchakan.adapters.entities.shared.AuditedEntity;
import org.tchakan.domain.model.catalog.Produit;

import java.math.BigDecimal;

/**
 * Variantes et images ne sont pas mappées en collections : elles sont lues par leurs propres
 * dépôts, ce qui évite les cycles et les collections périmées dans le contexte de persistance.
 * Leur suppression suit celle du produit (ON DELETE CASCADE).
 */
@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@Entity
@Table(name = "produits")
public class ProduitEntity extends AuditedEntity {
    @Column(name = "nom", nullable = false)
    private String name;

    @Column(name = "slug", nullable = false, unique = true)
    private String slug;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "prix", nullable = false, precision = 12, scale = 2)
    private BigDecimal price;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "categorie_id")
    private CategoryEntity category;

    @Column(name = "reference", unique = true, length = 100)
    private String reference;

    @Column(name = "disponible", nullable = false)
    private boolean available;

    public static ProduitEntity toEntity(Produit produit) {
        return ProduitEntity.builder()
                .id(produit.getId())
                .createdAt(produit.getCreatedAt())
                .updatedAt(produit.getUpdatedAt())
                .name(produit.getName())
                .slug(produit.getSlug())
                .description(produit.getDescription())
                .price(produit.getPrice())
                .category(produit.getCategory() != null ? CategoryEntity.toEntity(produit.getCategory()) : null)
                .reference(produit.getReference())
                .available(produit.isAvailable())
                .build();
    }

    /** Produit sans ses variantes ni ses images (le dépôt les ajoute). */
    public Produit toDomain() {
        Produit produit = new Produit();
        produit.setId(getId());
        produit.setCreatedAt(getCreatedAt());
        produit.setUpdatedAt(getUpdatedAt());
        produit.setName(name);
        produit.setSlug(slug);
        produit.setDescription(description);
        produit.setPrice(price);
        produit.setCategory(category != null ? category.toDomain() : null);
        produit.setReference(reference);
        produit.setAvailable(available);
        return produit;
    }
}
