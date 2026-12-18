package org.tchakan.adapters.entities;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import org.tchakan.adapters.entities.shared.AuditedEntity;
import org.tchakan.domain.model.catalog.ProductImage;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@Entity
@Table(name = "images_produit")
public class ProduitImageEntity extends AuditedEntity {
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "produit_id", nullable = false)
    private ProduitEntity product;

    @Column(name = "id_cloudinary", nullable = false)
    private String publicId;

    @Column(name = "url", nullable = false, length = 500)
    private String url;

    @Column(name = "principale", nullable = false)
    private boolean main;

    @Column(name = "ordre_affichage", nullable = false)
    private int displayOrder;

    public static ProduitImageEntity toEntity(ProductImage image) {
        return ProduitImageEntity.builder()
                .id(image.getId())
                .createdAt(image.getCreatedAt())
                .updatedAt(image.getUpdatedAt())
                .product(image.getProductId() != null ? ProduitEntity.builder().id(image.getProductId()).build() : null)
                .publicId(image.getPublicId())
                .url(image.getUrl())
                .main(image.isMain())
                .displayOrder(image.getDisplayOrder())
                .build();
    }

    public ProductImage toDomain() {
        ProductImage image = new ProductImage();
        image.setId(getId());
        image.setCreatedAt(getCreatedAt());
        image.setUpdatedAt(getUpdatedAt());
        image.setProductId(product != null ? product.getId() : null);
        image.setPublicId(publicId);
        image.setUrl(url);
        image.setMain(main);
        image.setDisplayOrder(displayOrder);
        return image;
    }
}
