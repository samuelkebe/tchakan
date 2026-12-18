package org.tchakan.domain.model.security;/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */

import java.io.Serializable;
import java.time.LocalDateTime;


public class Fonction implements Serializable {

    private static final long serialVersionUID = 2605578434144102159L;


    private Long id;

    private LocalDateTime createdAt;

    private LocalDateTime dateDernModification;

    private String libelle;

    private String description;

    private Boolean statutActif;

    private Fonction(Builder builder) {
        setId(builder.id);
        setCreatedAt(builder.createdAt);
        setDateDernModification(builder.dateDernModification);
        setLibelle(builder.libelle);
        setDescription(builder.description);
        setStatutActif(builder.statutActif);
    }

    public Fonction(Long id, LocalDateTime createdAt, LocalDateTime dateDernModification, String libelle, String description, Boolean statutActif) {
        this.id = id;
        this.createdAt = createdAt;
        this.dateDernModification = dateDernModification;
        this.libelle = libelle;
        this.description = description;
        this.statutActif = statutActif;
    }

    public Fonction() {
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

    public LocalDateTime getDateDernModification() {
        return dateDernModification;
    }

    public void setDateDernModification(LocalDateTime dateDernModification) {
        this.dateDernModification = dateDernModification;
    }

    public String getLibelle() {
        return libelle;
    }

    public void setLibelle(String libelle) {
        this.libelle = libelle;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Boolean getStatutActif() {
        return statutActif;
    }

    public void setStatutActif(Boolean statutActif) {
        this.statutActif = statutActif;
    }

    public static final class Builder {
        private Long id;
        private LocalDateTime createdAt;
        private LocalDateTime dateDernModification;
        private String libelle;
        private String description;
        private Boolean statutActif;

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

        public Builder dateDernModification(LocalDateTime dateDernModification) {
            this.dateDernModification = dateDernModification;
            return this;
        }

        public Builder libelle(String libelle) {
            this.libelle = libelle;
            return this;
        }

        public Builder description(String description) {
            this.description = description;
            return this;
        }

        public Builder statutActif(Boolean statutActif) {
            this.statutActif = statutActif;
            return this;
        }

        public Fonction build() {
            return new Fonction(this);
        }
    }
}
