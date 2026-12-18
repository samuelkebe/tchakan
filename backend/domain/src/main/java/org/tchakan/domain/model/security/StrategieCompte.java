package org.tchakan.domain.model.security;



import org.tchakan.domain.utils.Constant;
import org.tchakan.domain.utils.PasswordRegExGenerator;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;


public class StrategieCompte implements Serializable {

    private static final long serialVersionUID = 4821791910295299999L;

    public static final String SPECIAL_CHARS = "#?!@$%^&*-";
    /** Libellé de la stratégie appliquée quand aucun profil n'en définit. */
    public static final String DEFAUT = Constant.DEFAULT_CODE;
    protected LocalDateTime createdAt;
    protected LocalDateTime dateDernModification;

    private Long id;
    private String libelle;

    private String reference;

    private Integer dureeAlertePassword;

    private Integer dureeValiditePassword;

    private Integer longueurMinimalePassword;

    private Integer nbreCaractereMajuscule;

    private Integer nbrCaractereSpeciaux;

    private Integer nbrChiffre;

    private Integer nbrTentativeEchec;

    private String generatedRegex;

    /** Durée du verrouillage après trop d'échecs (0 = jusqu'au déverrouillage manuel). */
    private Integer dureeVerrouillageMinutes;

    public StrategieCompte(LocalDateTime createdAt, LocalDateTime dateDernModification, Long id, String libelle, String reference, Integer dureeAlertePassword, Integer dureeValiditePassword, Integer longueurMinimalePassword, Integer nbreCaractereMajuscule, Integer nbrCaractereSpeciaux, Integer nbrChiffre, Integer nbrTentativeEchec, String generatedRegex) {
        this.createdAt = createdAt;
        this.dateDernModification = dateDernModification;
        this.id = id;
        this.libelle = libelle;
        this.reference = reference;
        this.dureeAlertePassword = dureeAlertePassword;
        this.dureeValiditePassword = dureeValiditePassword;
        this.longueurMinimalePassword = longueurMinimalePassword;
        this.nbreCaractereMajuscule = nbreCaractereMajuscule;
        this.nbrCaractereSpeciaux = nbrCaractereSpeciaux;
        this.nbrChiffre = nbrChiffre;
        this.nbrTentativeEchec = nbrTentativeEchec;
        this.generatedRegex = generatedRegex;
    }

    public StrategieCompte() {
    }

    private StrategieCompte(Builder builder) {
        setCreatedAt(builder.createdAt);
        setDateDernModification(builder.dateDernModification);
        setId(builder.id);
        setLibelle(builder.libelle);
        setReference(builder.reference);
        setDureeAlertePassword(builder.dureeAlertePassword);
        setDureeValiditePassword(builder.dureeValiditePassword);
        setLongueurMinimalePassword(builder.longueurMinimalePassword);
        setNbreCaractereMajuscule(builder.nbreCaractereMajuscule);
        setNbrCaractereSpeciaux(builder.nbrCaractereSpeciaux);
        setNbrChiffre(builder.nbrChiffre);
        setNbrTentativeEchec(builder.nbrTentativeEchec);
        setGeneratedRegex(builder.generatedRegex);
        setDureeVerrouillageMinutes(builder.dureeVerrouillageMinutes);
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getDateDernModification() {
        return dateDernModification;
    }

    public void setDateDernModification(LocalDateTime dateDernModification) {
        this.dateDernModification = dateDernModification;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getLibelle() {
        return libelle;
    }

    public void setLibelle(String libelle) {
        this.libelle = libelle;
    }

    public String getReference() {
        return reference;
    }

    public void setReference(String reference) {
        this.reference = reference;
    }

    public Integer getDureeAlertePassword() {
        return dureeAlertePassword;
    }

    public void setDureeAlertePassword(Integer dureeAlertePassword) {
        this.dureeAlertePassword = dureeAlertePassword;
    }

    public Integer getDureeValiditePassword() {
        return dureeValiditePassword;
    }

    public void setDureeValiditePassword(Integer dureeValiditePassword) {
        this.dureeValiditePassword = dureeValiditePassword;
    }

    public Integer getLongueurMinimalePassword() {
        return longueurMinimalePassword;
    }

    public void setLongueurMinimalePassword(Integer longueurMinimalePassword) {
        this.longueurMinimalePassword = longueurMinimalePassword;
    }

    public Integer getNbreCaractereMajuscule() {
        return nbreCaractereMajuscule;
    }

    public void setNbreCaractereMajuscule(Integer nbreCaractereMajuscule) {
        this.nbreCaractereMajuscule = nbreCaractereMajuscule;
    }

    public Integer getNbrCaractereSpeciaux() {
        return nbrCaractereSpeciaux;
    }

    public void setNbrCaractereSpeciaux(Integer nbrCaractereSpeciaux) {
        this.nbrCaractereSpeciaux = nbrCaractereSpeciaux;
    }

    public Integer getNbrChiffre() {
        return nbrChiffre;
    }

    public void setNbrChiffre(Integer nbrChiffre) {
        this.nbrChiffre = nbrChiffre;
    }

    public Integer getNbrTentativeEchec() {
        return nbrTentativeEchec;
    }

    public void setNbrTentativeEchec(Integer nbrTentativeEchec) {
        this.nbrTentativeEchec = nbrTentativeEchec;
    }

    public String getGeneratedRegex() {
        return generatedRegex;
    }

    public void setGeneratedRegex(String generatedRegex) {
        this.generatedRegex = generatedRegex;
    }


    public Integer getDureeVerrouillageMinutes() {
        return dureeVerrouillageMinutes;
    }

    public void setDureeVerrouillageMinutes(Integer dureeVerrouillageMinutes) {
        this.dureeVerrouillageMinutes = dureeVerrouillageMinutes;
    }

    // ------------------------------------------------------------------ valeurs effectives (null = valeur par défaut)

    public int getLongueurMinimale() {
        return valeur(longueurMinimalePassword, 8);
    }

    public int getNbMajuscules() {
        return valeur(nbreCaractereMajuscule, 1);
    }

    public int getNbChiffres() {
        return valeur(nbrChiffre, 1);
    }

    public int getNbCaracteresSpeciaux() {
        return valeur(nbrCaractereSpeciaux, 0);
    }

    /** Échecs de connexion consécutifs avant verrouillage (0 = jamais). */
    public int getNbTentativesMax() {
        return valeur(nbrTentativeEchec, 5);
    }

    public int getDureeVerrouillage() {
        return valeur(dureeVerrouillageMinutes, 15);
    }

    /** Validité du mot de passe en jours (0 = sans expiration). */
    public int getDureeValiditeJours() {
        return valeur(dureeValiditePassword, 0);
    }

    public int getDureeAlerteJours() {
        return valeur(dureeAlertePassword, 0);
    }

    private static int valeur(Integer v, int parDefaut) {
        return v != null ? v : parDefaut;
    }

    /** Recalcule l'expression régulière et la référence après une modification. */
    public void recalculer() {
        this.generatedRegex = PasswordRegExGenerator.generateRegex(getLongueurMinimale(), getNbMajuscules(),
                getNbCaracteresSpeciaux(), getNbChiffres(), SPECIAL_CHARS);
        this.reference = String.format("LM%s-NM%s-NS%s-NC%s-NT%s-DV%s-DA%s", getLongueurMinimale(), getNbMajuscules(),
                getNbCaracteresSpeciaux(), getNbChiffres(), getNbTentativesMax(), getDureeValiditeJours(),
                getDureeAlerteJours());
    }

    /** Liste des règles que le mot de passe ne respecte pas (vide s'il est conforme). */
    public List<String> verifier(String motDePasse) {
        List<String> erreurs = new ArrayList<>();
        String mdp = motDePasse == null ? "" : motDePasse;
        if (mdp.length() < getLongueurMinimale()) {
            erreurs.add("au moins " + getLongueurMinimale() + " caractères");
        }
        if (mdp.chars().filter(Character::isUpperCase).count() < getNbMajuscules()) {
            erreurs.add("au moins " + getNbMajuscules() + " majuscule(s)");
        }
        if (mdp.chars().filter(Character::isDigit).count() < getNbChiffres()) {
            erreurs.add("au moins " + getNbChiffres() + " chiffre(s)");
        }
        if (mdp.chars().filter(c -> SPECIAL_CHARS.indexOf(c) >= 0).count() < getNbCaracteresSpeciaux()) {
            erreurs.add("au moins " + getNbCaracteresSpeciaux() + " caractère(s) spécial(aux) parmi " + SPECIAL_CHARS);
        }
        return erreurs;
    }

    public static final class Builder {
        private LocalDateTime createdAt;
        private LocalDateTime dateDernModification;
        private Long id;
        private String libelle;
        private String reference;
        private Integer dureeAlertePassword;
        private Integer dureeValiditePassword;
        private Integer longueurMinimalePassword;
        private Integer nbreCaractereMajuscule;
        private Integer nbrCaractereSpeciaux;
        private Integer nbrChiffre;
        private Integer nbrTentativeEchec;
        private String generatedRegex;
        private Integer dureeVerrouillageMinutes;

        public Builder() {
        }

        public static Builder builder() {
            return new Builder();
        }

        public Builder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public Builder dateDernModification(LocalDateTime dateDernModification) {
            this.dateDernModification = dateDernModification;
            return this;
        }

        public Builder id(Long id) {
            this.id = id;
            return this;
        }

        public Builder libelle(String libelle) {
            this.libelle = libelle;
            return this;
        }

        public Builder reference(String reference) {
            this.reference = reference;
            return this;
        }

        public Builder dureeAlertePassword(Integer dureeAlertePassword) {
            this.dureeAlertePassword = dureeAlertePassword;
            return this;
        }

        public Builder dureeValiditePassword(Integer dureeValiditePassword) {
            this.dureeValiditePassword = dureeValiditePassword;
            return this;
        }

        public Builder longueurMinimalePassword(Integer longueurMinimalePassword) {
            this.longueurMinimalePassword = longueurMinimalePassword;
            return this;
        }

        public Builder nbreCaractereMajuscule(Integer nbreCaractereMajuscule) {
            this.nbreCaractereMajuscule = nbreCaractereMajuscule;
            return this;
        }

        public Builder nbrCaractereSpeciaux(Integer nbrCaractereSpeciaux) {
            this.nbrCaractereSpeciaux = nbrCaractereSpeciaux;
            return this;
        }

        public Builder nbrChiffre(Integer nbrChiffre) {
            this.nbrChiffre = nbrChiffre;
            return this;
        }

        public Builder nbrTentativeEchec(Integer nbrTentativeEchec) {
            this.nbrTentativeEchec = nbrTentativeEchec;
            return this;
        }

        public Builder generatedRegex(String generatedRegex) {
            this.generatedRegex = generatedRegex;
            return this;
        }

        public Builder dureeVerrouillageMinutes(Integer dureeVerrouillageMinutes) {
            this.dureeVerrouillageMinutes = dureeVerrouillageMinutes;
            return this;
        }

        public StrategieCompte build() {
            return new StrategieCompte(this);
        }

        /**
         * @return
         */
        public String generateRegex() {
            return PasswordRegExGenerator.generateRegex(longueurMinimalePassword, nbreCaractereMajuscule,
                    nbrCaractereSpeciaux, nbrChiffre, SPECIAL_CHARS);
        }

        /**
         * @return
         */
        public String generateReference() {
            return String.format("LM%s-NM%s-NS%s-NC%s-NT%s-DV%s-DA%s", this.longueurMinimalePassword,
                    this.nbreCaractereMajuscule, this.nbrCaractereSpeciaux, this.nbrChiffre,
                    this.nbrTentativeEchec, this.dureeValiditePassword, this.dureeAlertePassword);
        }

        public boolean isRemovable() {
            return id != null && !Constant.DEFAULT_CODE.equals(libelle);
        }

        public boolean isEditable() {
            return !Constant.DEFAULT_CODE.equals(libelle);
        }

    }
}
