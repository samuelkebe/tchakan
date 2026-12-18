package org.tchakan.adapters.entities.security;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import org.tchakan.adapters.entities.shared.AuditedEntity;
import org.tchakan.domain.model.enums.Genre;
import org.tchakan.domain.model.enums.Role;
import org.tchakan.domain.model.security.Utilisateur;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@Entity
@Table(name = "utilisateurs")
public class UtilisateurEntity extends AuditedEntity {
    @Column(name = "login", nullable = false, unique = true, length = 50)
    private String login;

    @Column(name = "mot_de_passe", nullable = false)
    private String password;

    @Column(name = "email", nullable = false, unique = true, length = 100)
    private String email;

    @Column(name = "nom", nullable = false, length = 100)
    private String nom;

    @Column(name = "prenom", nullable = false, length = 100)
    private String prenom;

    @Column(name = "telephone", length = 30)
    private String telephone;

    @Enumerated(EnumType.STRING)
    @Column(name = "genre", length = 20)
    private Genre genre;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", length = 20)
    private Role role;

    @Column(name = "ref_utilisateur", length = 30)
    private String refUtilisateur;

    @Column(name = "actif", nullable = false)
    private boolean statutActif;

    @Column(name = "nb_tentatives_echouees", nullable = false)
    private int nbTentativesEchouees;

    @Column(name = "verrouille_jusqu_a")
    private LocalDateTime verrouilleJusquA;

    @Column(name = "date_derniere_connexion")
    private LocalDateTime dateDernConnexion;

    @Column(name = "date_changement_mot_de_passe")
    private LocalDateTime passwordChangedAt;

    @Column(name = "date_expiration_mot_de_passe")
    private LocalDateTime datePasswordExpire;

    @Column(name = "changement_mot_de_passe_requis", nullable = false)
    private boolean passwordChangeRequired;

    @Column(name = "date_suppression")
    private LocalDateTime deletedAt;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(name = "utilisateurs_profils",
            joinColumns = @JoinColumn(name = "utilisateur_id"),
            inverseJoinColumns = @JoinColumn(name = "profil_id"))
    @Builder.Default
    private Set<ProfilAccesEntity> profils = new HashSet<>();

    public static UtilisateurEntity toEntity(Utilisateur utilisateur) {
        return UtilisateurEntity.builder()
                .id(utilisateur.getId())
                .createdAt(utilisateur.getCreatedAt())
                .updatedAt(utilisateur.getDateDernModification())
                .login(utilisateur.getLogin())
                .password(utilisateur.getPassword())
                .email(utilisateur.getEmail())
                .nom(utilisateur.getNom())
                .prenom(utilisateur.getPrenom())
                .telephone(utilisateur.getTelephone())
                .genre(utilisateur.getGenre())
                .role(utilisateur.getRole())
                .refUtilisateur(utilisateur.getRefUtilisateur())
                .statutActif(utilisateur.isActif())
                .nbTentativesEchouees(utilisateur.getNbTentativesEchouees())
                .verrouilleJusquA(utilisateur.getVerrouilleJusquA())
                .dateDernConnexion(utilisateur.getDateDernConnexion())
                .passwordChangedAt(utilisateur.getPasswordChangedAt())
                .datePasswordExpire(utilisateur.getDatePasswordExpire())
                .passwordChangeRequired(utilisateur.isPasswordChangeRequired())
                .deletedAt(utilisateur.getDeletedAt())
                .profils(utilisateur.getProfils().stream().map(ProfilAccesEntity::toEntity).collect(Collectors.toSet()))
                .build();
    }

    public Utilisateur toDomain() {
        Utilisateur utilisateur = new Utilisateur.Builder()
                .id(getId())
                .createdAt(getCreatedAt())
                .dateDernModification(getUpdatedAt())
                .login(login)
                .password(password)
                .email(email)
                .nom(nom)
                .prenom(prenom)
                .telephone(telephone)
                .genre(genre)
                .role(role)
                .statutActif(statutActif)
                .nbTentativesEchouees(nbTentativesEchouees)
                .verrouilleJusquA(verrouilleJusquA)
                .dateDernConnexion(dateDernConnexion)
                .passwordChangedAt(passwordChangedAt)
                .datePasswordExpire(datePasswordExpire)
                .passwordChangeRequired(passwordChangeRequired)
                .deletedAt(deletedAt)
                .profils(profils.stream().map(ProfilAccesEntity::toDomain).collect(Collectors.toSet()))
                .build();
        utilisateur.setRefUtilisateur(refUtilisateur);
        return utilisateur;
    }
}
