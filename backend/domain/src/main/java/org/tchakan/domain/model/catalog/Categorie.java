package org.tchakan.domain.model.catalog;

import org.tchakan.domain.model.shared.BaseEntity;

public class Categorie extends BaseEntity {
    private String name;
    /** Identifiant d'URL, identique à celui du site (ex. « casquettes »). */
    private String slug;
    private String description;
    private boolean active = true;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}
