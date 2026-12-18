package org.tchakan.domain.model.security;/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */





import org.tchakan.domain.model.enums.Genre;

import org.tchakan.domain.model.enums.Role;
import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.HashSet;
import java.util.Optional;
import java.util.TreeSet;
import java.util.Set;

public class Utilisateur implements Serializable {


    private static final long serialVersionUID = 6839172631570706350L;


    private Long id;
    private LocalDateTime createdAt;
    private LocalDateTime deletedAt;
    private LocalDateTime dateDernConnexion;
    private LocalDateTime dateDernModification;
    private String email;
    private String login;
    private String nom;
    private String prenom;
    private String password;
    private LocalDateTime datePasswordExpire;
    private Boolean statutActif;
    private Genre genre;
    private Role role;
    private String telephone;
    private Utilisateur superieurHierachique;
    private String refUtilisateur;
    private Boolean passwordChangeRequired;
    private LocalDateTime passwordChangedAt;

    private Set<ProfilAcces> profils = new HashSet<ProfilAcces>();
    /** Échecs de connexion consécutifs. */
    private int nbTentativesEchouees;
    /** Fin du verrouillage (null = compte non verrouillé). */
    private LocalDateTime verrouilleJusquA;

    /** Date utilisée pour un verrouillage sans limite de durée (déverrouillage manuel). */
    public static final LocalDateTime VERROUILLAGE_INDEFINI = LocalDateTime.of(9999, 12, 31, 0, 0);

    public Utilisateur(Long id, LocalDateTime createdAt, LocalDateTime deletedAt, LocalDateTime dateDernConnexion, LocalDateTime dateDernModification, String email, String login, String nom, String prenom, String password, LocalDateTime datePasswordExpire, Role role, Boolean statutActif, Genre genre, String telephone, Utilisateur superieurHierachique,  String refUtilisateur, Boolean passwordChangeRequired, LocalDateTime passwordChangedAt, Set<ProfilAcces> profils) {
        this.id = id;
        this.createdAt = createdAt;
        this.deletedAt = deletedAt;
        this.dateDernConnexion = dateDernConnexion;
        this.dateDernModification = dateDernModification;
        this.email = email;
        this.login = login;
        this.nom = nom;
        this.prenom = prenom;
        this.password = password;
        this.datePasswordExpire = datePasswordExpire;
        this.statutActif = statutActif;
        this.genre = genre;
        this.role = role;
        this.telephone = telephone;
        this.superieurHierachique = superieurHierachique;
        this.refUtilisateur = refUtilisateur;
        this.passwordChangeRequired = passwordChangeRequired;
        this.passwordChangedAt = passwordChangedAt;
        this.profils = profils != null ? profils : new HashSet<>();
    }

    public Utilisateur() {
    }

    private Utilisateur(Builder builder) {
        setId(builder.id);
        setCreatedAt(builder.createdAt);
        setDeletedAt(builder.deletedAt);
        setDateDernConnexion(builder.dateDernConnexion);
        setDateDernModification(builder.dateDernModification);
        setEmail(builder.email);
        setLogin(builder.login);
        setNom(builder.nom);
        setPrenom(builder.prenom);
        setPassword(builder.password);
        setDatePasswordExpire(builder.datePasswordExpire);
        setStatutActif(builder.statutActif);
        setGenre(builder.genre);
        setRole(builder.role);
        setTelephone(builder.telephone);
        setRefUtilisateur(builder.refUtilisateur);
        setPasswordChangeRequired(builder.passwordChangeRequired);
        setPasswordChangedAt(builder.passwordChangedAt);
        setProfils(builder.profils);
        setNbTentativesEchouees(builder.nbTentativesEchouees);
        setVerrouilleJusquA(builder.verrouilleJusquA);
    }


    String userInfos() {
        return String.format("%s %s (%s)", getNom(), getPrenom(), getEmail());
    }

    public String fullName() {
        return String.format("%s %s", getNom(), getPrenom());
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getDeletedAt() {
        return deletedAt;
    }

    public void setDeletedAt(LocalDateTime deletedAt) {
        this.deletedAt = deletedAt;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public boolean isPasswordChangeRequired() {
        return Boolean.TRUE.equals(passwordChangeRequired);
    }

    public void setPasswordChangeRequired(Boolean passwordChangeRequired) {
        this.passwordChangeRequired = passwordChangeRequired;
    }

    public LocalDateTime getPasswordChangedAt() {
        return passwordChangedAt;
    }

    public void setPasswordChangedAt(LocalDateTime passwordChangedAt) {
        this.passwordChangedAt = passwordChangedAt;
    }

    public LocalDateTime getDateDernConnexion() {
        return dateDernConnexion;
    }

    public void setDateDernConnexion(LocalDateTime dateDernConnexion) {
        this.dateDernConnexion = dateDernConnexion;
    }

    public LocalDateTime getDateDernModification() {
        return dateDernModification;
    }

    public void setDateDernModification(LocalDateTime dateDernModification) {
        this.dateDernModification = dateDernModification;
    }


    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getLogin() {
        return login;
    }

    public void setLogin(String login) {
        this.login = login;
    }


    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public String getPrenom() {
        return prenom;
    }

    public void setPrenom(String prenom) {
        this.prenom = prenom;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public LocalDateTime getDatePasswordExpire() {
        return datePasswordExpire;
    }

    public void setDatePasswordExpire(LocalDateTime datePasswordExpire) {
        this.datePasswordExpire = datePasswordExpire;
    }

    public Boolean getStatutActif() {
        return statutActif;
    }

    public void setStatutActif(Boolean statutActif) {
        this.statutActif = statutActif;
    }

    public Genre getGenre() {
        return genre;
    }

    public void setGenre(Genre genre) {
        this.genre = genre;
    }

    public String getTelephone() {
        return telephone;
    }

    public void setTelephone(String telephone) {
        this.telephone = telephone;
    }



    public String getRefUtilisateur() {
        return refUtilisateur;
    }

    public void setRefUtilisateur(String refUtilisateur) {
        this.refUtilisateur = refUtilisateur;
    }





    public Set<ProfilAcces> getProfils() {
        return profils;
    }

    public void setProfils(Set<ProfilAcces> profils) {
        this.profils = profils != null ? profils : new HashSet<>();
    }


    // ------------------------------------------------------------------ verrouillage du compte

    public int getNbTentativesEchouees() {
        return nbTentativesEchouees;
    }

    public void setNbTentativesEchouees(int nbTentativesEchouees) {
        this.nbTentativesEchouees = nbTentativesEchouees;
    }

    public LocalDateTime getVerrouilleJusquA() {
        return verrouilleJusquA;
    }

    public void setVerrouilleJusquA(LocalDateTime verrouilleJusquA) {
        this.verrouilleJusquA = verrouilleJusquA;
    }

    // ------------------------------------------------------------------ règles métier

    public boolean isActif() {
        return Boolean.TRUE.equals(statutActif);
    }

    public boolean hasProfil(String code) {
        return profils != null && profils.stream().anyMatch(p -> code.equals(p.getCode()));
    }

    public boolean isSuperAdminActif() {
        return isActif() && profils != null && profils.stream().anyMatch(p -> p.isActif() && p.isSuperAdmin());
    }

    /** Codes des fonctionnalités actives accordées par les profils actifs, triés. */
    public Set<String> getCodesFonctionnalites() {
        Set<String> codes = new TreeSet<>();
        if (profils != null) {
            profils.stream().filter(ProfilAcces::isActif)
                    .flatMap(p -> p.getFonctionnalites() == null ? java.util.stream.Stream.empty() : p.getFonctionnalites().stream())
                    .filter(Fonctionnalite::isActif)
                    .forEach(f -> codes.add(f.getCode()));
        }
        return codes;
    }

    /** Stratégie du premier profil (par id) qui en définit une. */
    public Optional<StrategieCompte> getStrategieCompte() {
        return premierProfil(p -> p.getStrategieCompte() != null).map(ProfilAcces::getStrategieCompte);
    }

    /** Page d'accueil du premier profil actif (par id) qui en définit une. */
    public Optional<Fonctionnalite> getFonctionnaliteAccueil() {
        return premierProfil(p -> p.isActif() && p.getFonctionnaliteAccueil() != null)
                .map(ProfilAcces::getFonctionnaliteAccueil);
    }

    private Optional<ProfilAcces> premierProfil(java.util.function.Predicate<ProfilAcces> filtre) {
        return profils == null ? Optional.empty() : profils.stream().filter(filtre)
                .min(Comparator.comparing(ProfilAcces::getId, Comparator.nullsLast(Comparator.naturalOrder())));
    }

    public boolean isVerrouille(LocalDateTime maintenant) {
        return verrouilleJusquA != null && maintenant.isBefore(verrouilleJusquA);
    }

    public boolean isMotDePasseExpire(LocalDateTime maintenant) {
        return datePasswordExpire != null && !maintenant.isBefore(datePasswordExpire);
    }

    /** Vrai si l'utilisateur doit changer son mot de passe avant d'accéder au back-office. */
    public boolean doitChangerMotDePasse(LocalDateTime maintenant) {
        return isPasswordChangeRequired() || isMotDePasseExpire(maintenant);
    }

    /**
     * Compte un échec de connexion et verrouille le compte si la stratégie le prévoit.
     *
     * @return vrai si le compte vient d'être verrouillé
     */
    public boolean enregistrerEchecConnexion(StrategieCompte strategie, LocalDateTime maintenant) {
        if (verrouilleJusquA != null && !isVerrouille(maintenant)) {
            verrouilleJusquA = null; // le verrouillage précédent a expiré
            nbTentativesEchouees = 0;
        }
        nbTentativesEchouees++;
        int max = strategie.getNbTentativesMax();
        if (max > 0 && nbTentativesEchouees >= max && !isVerrouille(maintenant)) {
            int duree = strategie.getDureeVerrouillage();
            verrouilleJusquA = duree > 0 ? maintenant.plusMinutes(duree) : VERROUILLAGE_INDEFINI;
            return true;
        }
        return false;
    }

    public void enregistrerConnexionReussie(LocalDateTime maintenant) {
        deverrouiller();
        dateDernConnexion = maintenant;
    }

    public void deverrouiller() {
        nbTentativesEchouees = 0;
        verrouilleJusquA = null;
    }

    /**
     * Remplace le mot de passe (déjà haché). Les jetons émis avant cette date deviennent invalides.
     *
     * @param temporaire vrai si un administrateur l'a fixé : l'utilisateur devra le changer
     */
    public void definirMotDePasse(String hash, StrategieCompte strategie, boolean temporaire, LocalDateTime maintenant) {
        this.password = hash;
        this.passwordChangedAt = maintenant;
        this.passwordChangeRequired = temporaire;
        int validite = strategie.getDureeValiditeJours();
        this.datePasswordExpire = validite > 0 ? maintenant.plusDays(validite) : null;
    }

    public static final class Builder {
        private Long id;
        private LocalDateTime createdAt;
        private LocalDateTime deletedAt;
        private LocalDateTime dateDernConnexion;
        private LocalDateTime dateDernModification;
        private String email;
        private String login;
        private String nom;
        private String prenom;
        private String password;
        private LocalDateTime datePasswordExpire;
        private Boolean statutActif;
        private Genre genre;
        private Role role;
        private String telephone;
        private Utilisateur superieurHierachique;
        private String refUtilisateur;
        private Boolean passwordChangeRequired;
        private LocalDateTime passwordChangedAt;
        private Set<ProfilAcces> profils;
        private int nbTentativesEchouees;
        private LocalDateTime verrouilleJusquA;

        public Builder() {
        }

        public Builder id(Long val) {
            id = val;
            return this;
        }

        public Builder createdAt(LocalDateTime val) {
            createdAt = val;
            return this;
        }

        public Builder deletedAt(LocalDateTime val) {
            deletedAt = val;
            return this;
        }

        public Builder dateDernConnexion(LocalDateTime val) {
            dateDernConnexion = val;
            return this;
        }

        public Builder dateDernModification(LocalDateTime val) {
            dateDernModification = val;
            return this;
        }

        public Builder email(String val) {
            email = val;
            return this;
        }

        public Builder login(String val) {
            login = val;
            return this;
        }

        public Builder nom(String val) {
            nom = val;
            return this;
        }

        public Builder prenom(String val) {
            prenom = val;
            return this;
        }

        public Builder password(String val) {
            password = val;
            return this;
        }

        public Builder datePasswordExpire(LocalDateTime val) {
            datePasswordExpire = val;
            return this;
        }

        public Builder statutActif(Boolean val) {
            statutActif = val;
            return this;
        }

        public Builder genre(Genre val) {
            genre = val;
            return this;
        }
        public Builder role(Role val) {
            role = val;
            return this;
        }

        public Builder telephone(String val) {
            telephone = val;
            return this;
        }

        public Builder superieurHierachique(Utilisateur val) {
            superieurHierachique = val;
            return this;
        }

        public Builder passwordChangeRequired(Boolean val) {
            passwordChangeRequired = val;
            return this;
        }

        public Builder passwordChangedAt(LocalDateTime val) {
            passwordChangedAt = val;
            return this;
        }

        public Builder profils(Set<ProfilAcces> val) {
            profils = val;
            return this;
        }

        public Builder nbTentativesEchouees(int val) {
            nbTentativesEchouees = val;
            return this;
        }

        public Builder verrouilleJusquA(LocalDateTime val) {
            verrouilleJusquA = val;
            return this;
        }

        public Utilisateur build() {
            return new Utilisateur(this);
        }
    }
}
