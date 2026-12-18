package org.tchakan.adapters.entities.security;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import org.tchakan.adapters.entities.shared.AuditedEntity;
import org.tchakan.domain.model.security.StrategieCompte;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@Entity
@Table(name = "strategies_compte")
public class StrategieCompteEntity extends AuditedEntity {
    @Column(name = "libelle", nullable = false, unique = true, length = 150)
    private String libelle;

    @Column(name = "reference", length = 150)
    private String reference;

    @Column(name = "longueur_minimale", nullable = false)
    private Integer longueurMinimalePassword;

    @Column(name = "nb_majuscules", nullable = false)
    private Integer nbreCaractereMajuscule;

    @Column(name = "nb_chiffres", nullable = false)
    private Integer nbrChiffre;

    @Column(name = "nb_caracteres_speciaux", nullable = false)
    private Integer nbrCaractereSpeciaux;

    @Column(name = "nb_tentatives_max", nullable = false)
    private Integer nbrTentativeEchec;

    @Column(name = "duree_verrouillage_minutes", nullable = false)
    private Integer dureeVerrouillageMinutes;

    @Column(name = "duree_validite_jours", nullable = false)
    private Integer dureeValiditePassword;

    @Column(name = "duree_alerte_jours", nullable = false)
    private Integer dureeAlertePassword;

    @Column(name = "expression_reguliere", length = 180)
    private String generatedRegex;

    public static StrategieCompteEntity toEntity(StrategieCompte strategie) {
        return StrategieCompteEntity.builder()
                .id(strategie.getId())
                .createdAt(strategie.getCreatedAt())
                .updatedAt(strategie.getDateDernModification())
                .libelle(strategie.getLibelle())
                .reference(strategie.getReference())
                .longueurMinimalePassword(strategie.getLongueurMinimale())
                .nbreCaractereMajuscule(strategie.getNbMajuscules())
                .nbrChiffre(strategie.getNbChiffres())
                .nbrCaractereSpeciaux(strategie.getNbCaracteresSpeciaux())
                .nbrTentativeEchec(strategie.getNbTentativesMax())
                .dureeVerrouillageMinutes(strategie.getDureeVerrouillage())
                .dureeValiditePassword(strategie.getDureeValiditeJours())
                .dureeAlertePassword(strategie.getDureeAlerteJours())
                .generatedRegex(strategie.getGeneratedRegex())
                .build();
    }

    public StrategieCompte toDomain() {
        return new StrategieCompte.Builder()
                .id(getId())
                .createdAt(getCreatedAt())
                .dateDernModification(getUpdatedAt())
                .libelle(libelle)
                .reference(reference)
                .longueurMinimalePassword(longueurMinimalePassword)
                .nbreCaractereMajuscule(nbreCaractereMajuscule)
                .nbrChiffre(nbrChiffre)
                .nbrCaractereSpeciaux(nbrCaractereSpeciaux)
                .nbrTentativeEchec(nbrTentativeEchec)
                .dureeVerrouillageMinutes(dureeVerrouillageMinutes)
                .dureeValiditePassword(dureeValiditePassword)
                .dureeAlertePassword(dureeAlertePassword)
                .generatedRegex(generatedRegex)
                .build();
    }
}
