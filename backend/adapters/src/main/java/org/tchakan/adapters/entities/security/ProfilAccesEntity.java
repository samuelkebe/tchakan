package org.tchakan.adapters.entities.security;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import org.tchakan.adapters.entities.shared.AuditedEntity;
import org.tchakan.domain.model.security.ProfilAcces;

import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@Entity
@Table(name = "profils_acces")
public class ProfilAccesEntity extends AuditedEntity {
    @Column(name = "code", nullable = false, unique = true, length = 50)
    private String code;

    @Column(name = "libelle", nullable = false, length = 150)
    private String libelle;

    @Column(name = "description", length = 500)
    private String description;

    @Column(name = "actif", nullable = false)
    private boolean statutActif;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "strategie_compte_id")
    private StrategieCompteEntity strategieCompte;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "fonctionnalite_accueil_id")
    private FonctionnaliteEntity fonctionnaliteAccueil;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(name = "profils_acces_fonctionnalites",
            joinColumns = @JoinColumn(name = "profil_id"),
            inverseJoinColumns = @JoinColumn(name = "fonctionnalite_id"))
    @Builder.Default
    private Set<FonctionnaliteEntity> fonctionnalites = new HashSet<>();

    public static ProfilAccesEntity toEntity(ProfilAcces profil) {
        return ProfilAccesEntity.builder()
                .id(profil.getId())
                .createdAt(profil.getCreatedAt())
                .updatedAt(profil.getDateDernModification())
                .code(profil.getCode())
                .libelle(profil.getLibelle())
                .description(profil.getDescription())
                .statutActif(profil.isActif())
                .strategieCompte(profil.getStrategieCompte() != null ? StrategieCompteEntity.toEntity(profil.getStrategieCompte()) : null)
                .fonctionnaliteAccueil(profil.getFonctionnaliteAccueil() != null ? FonctionnaliteEntity.toEntity(profil.getFonctionnaliteAccueil()) : null)
                .fonctionnalites(profil.getFonctionnalites().stream().map(FonctionnaliteEntity::toEntity).collect(Collectors.toSet()))
                .build();
    }

    public ProfilAcces toDomain() {
        return new ProfilAcces.Builder()
                .id(getId())
                .createdAt(getCreatedAt())
                .dateDernModification(getUpdatedAt())
                .code(code)
                .libelle(libelle)
                .description(description)
                .statutActif(statutActif)
                .strategieCompte(strategieCompte != null ? strategieCompte.toDomain() : null)
                .fonctionnaliteAccueil(fonctionnaliteAccueil != null ? fonctionnaliteAccueil.toDomain() : null)
                .fonctionnalites(fonctionnalites.stream().map(FonctionnaliteEntity::toDomain).collect(Collectors.toSet()))
                .build();
    }
}
