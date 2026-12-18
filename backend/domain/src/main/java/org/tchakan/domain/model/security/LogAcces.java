package org.tchakan.domain.model.security;



import org.tchakan.domain.model.enums.TypeLog;

import java.io.Serializable;
import java.time.LocalDateTime;

public class LogAcces implements Serializable {

    private static final long serialVersionUID = -8482686345603028663L;


    private Long id;


    private LocalDateTime createdAt;

    private String libelle;

    private String auteur;

    private String description;

    private Fonctionnalite fonctionnalite;

    private TypeLog type;

    private String adresseIp;

    private LogAcces(Builder builder) {
        setId(builder.id);
        setCreatedAt(builder.createdAt);
        setLibelle(builder.libelle);
        setAuteur(builder.auteur);
        setDescription(builder.description);
        setFonctionnalite(builder.fonctionnalite);
        setType(builder.type);
        setAdresseIp(builder.adresseIp);
    }

    public LogAcces(Long id, LocalDateTime createdAt, String libelle, String auteur, String description, Fonctionnalite fonctionnalite, TypeLog type) {
        this.id = id;
        this.createdAt = createdAt;
        this.libelle = libelle;
        this.auteur = auteur;
        this.description = description;
        this.fonctionnalite = fonctionnalite;
        this.type = type;
    }

    public LogAcces() {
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

    public String getLibelle() {
        return libelle;
    }

    public void setLibelle(String libelle) {
        this.libelle = libelle;
    }

    public String getAuteur() {
        return auteur;
    }

    public void setAuteur(String auteur) {
        this.auteur = auteur;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Fonctionnalite getFonctionnalite() {
        return fonctionnalite;
    }

    public void setFonctionnalite(Fonctionnalite fonctionnalite) {
        this.fonctionnalite = fonctionnalite;
    }

    public TypeLog getType() {
        return type;
    }

    public void setType(TypeLog type) {
        this.type = type;
    }

    public String getAdresseIp() {
        return adresseIp;
    }

    public void setAdresseIp(String adresseIp) {
        this.adresseIp = adresseIp;
    }

    /** Entrée du journal datée de maintenant. */
    public static LogAcces of(TypeLog type, String libelle, String description, String auteur, String adresseIp) {
        return new Builder().type(type).libelle(libelle).description(description).auteur(auteur)
                .adresseIp(adresseIp).createdAt(LocalDateTime.now()).build();
    }

    public static final class Builder {
        private Long id;
        private LocalDateTime createdAt;
        private String libelle;
        private String auteur;
        private String description;
        private Fonctionnalite fonctionnalite;
        private TypeLog type;
        private String adresseIp;

        public Builder() {
        }

        public static Builder builder() {
            return new Builder();
        }

        public Builder id(Long id) {
            this.id = id;
            return this;
        }

        public Builder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }

        public Builder libelle(String libelle) {
            this.libelle = libelle;
            return this;
        }

        public Builder auteur(String auteur) {
            this.auteur = auteur;
            return this;
        }

        public Builder description(String description) {
            this.description = description;
            return this;
        }

        public Builder fonctionnalite(Fonctionnalite fonctionnalite) {
            this.fonctionnalite = fonctionnalite;
            return this;
        }

        public Builder type(TypeLog type) {
            this.type = type;
            return this;
        }

        public Builder adresseIp(String adresseIp) {
            this.adresseIp = adresseIp;
            return this;
        }

        public LogAcces build() {
            return new LogAcces(this);
        }
    }
}
