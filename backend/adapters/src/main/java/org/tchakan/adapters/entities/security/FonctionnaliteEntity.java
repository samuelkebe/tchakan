package org.tchakan.adapters.entities.security;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import org.tchakan.adapters.entities.shared.AuditedEntity;
import org.tchakan.domain.model.security.Fonctionnalite;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@Entity
@Table(name = "fonctionnalites")
public class FonctionnaliteEntity extends AuditedEntity {
    @Column(name = "code", nullable = false, unique = true, length = 100)
    private String code;

    @Column(name = "libelle", nullable = false, length = 200)
    private String libelle;

    @Column(name = "page_url", length = 250)
    private String pageUrl;

    @Column(name = "description", length = 500)
    private String description;

    @Column(name = "actif", nullable = false)
    private boolean statutActif;

    public static FonctionnaliteEntity toEntity(Fonctionnalite fonctionnalite) {
        return FonctionnaliteEntity.builder()
                .id(fonctionnalite.getId())
                .createdAt(fonctionnalite.getCreatedAt())
                .code(fonctionnalite.getCode())
                .libelle(fonctionnalite.getLibelle())
                .pageUrl(fonctionnalite.getPageUrl())
                .description(fonctionnalite.getDescription())
                .statutActif(fonctionnalite.isActif())
                .build();
    }

    public Fonctionnalite toDomain() {
        return new Fonctionnalite.Builder()
                .id(getId())
                .createdAt(getCreatedAt())
                .code(code)
                .libelle(libelle)
                .pageUrl(pageUrl)
                .description(description)
                .statutActif(statutActif)
                .build();
    }
}
