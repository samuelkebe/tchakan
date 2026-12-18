package org.tchakan.domain.model.catalog;

import org.tchakan.domain.model.shared.BaseEntity;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public class Produit extends BaseEntity {
    private String name;
    /** Identifiant d'URL, identique à celui du site (ex. « casquette-vibe »). */
    private String slug;
    private String description;
    /** Prix de vente en FCFA. */
    private BigDecimal price;
    private Categorie category;
    /** Référence interne (SKU), facultative. */
    private String reference;
    private boolean available = true;
    private List<ProduitVariant> variants = new ArrayList<>();
    private List<ProductImage> images = new ArrayList<>();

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

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public Categorie getCategory() {
        return category;
    }

    public void setCategory(Categorie category) {
        this.category = category;
    }

    public String getReference() {
        return reference;
    }

    public void setReference(String reference) {
        this.reference = reference;
    }

    public boolean isAvailable() {
        return available;
    }

    public void setAvailable(boolean available) {
        this.available = available;
    }

    public List<ProduitVariant> getVariants() {
        return variants;
    }

    public void setVariants(List<ProduitVariant> variants) {
        this.variants = variants != null ? variants : new ArrayList<>();
    }

    public List<ProductImage> getImages() {
        return images;
    }

    public void setImages(List<ProductImage> images) {
        this.images = images != null ? images : new ArrayList<>();
    }
}
