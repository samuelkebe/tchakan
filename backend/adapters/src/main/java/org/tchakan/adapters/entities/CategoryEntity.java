package org.tchakan.adapters.entities;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import org.tchakan.adapters.entities.shared.AuditedEntity;
import org.tchakan.domain.model.catalog.Categorie;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@Entity
@Table(name = "categories")
public class CategoryEntity extends AuditedEntity {
    @Column(name = "nom", nullable = false)
    private String name;

    @Column(name = "slug", nullable = false, unique = true, length = 100)
    private String slug;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "actif", nullable = false)
    private boolean active;

    public static CategoryEntity toEntity(Categorie categorie) {
        return CategoryEntity.builder()
                .id(categorie.getId())
                .createdAt(categorie.getCreatedAt())
                .updatedAt(categorie.getUpdatedAt())
                .name(categorie.getName())
                .slug(categorie.getSlug())
                .description(categorie.getDescription())
                .active(categorie.isActive())
                .build();
    }

    public Categorie toDomain() {
        Categorie categorie = new Categorie();
        categorie.setId(getId());
        categorie.setCreatedAt(getCreatedAt());
        categorie.setUpdatedAt(getUpdatedAt());
        categorie.setName(name);
        categorie.setSlug(slug);
        categorie.setDescription(description);
        categorie.setActive(active);
        return categorie;
    }
}
