package org.tchakan.domain.model.catalog;

import org.tchakan.domain.model.shared.BaseEntity;

public class ProductImage extends BaseEntity {
    private Long productId;
    /** Identifiant de l'image chez l'hébergeur (Cloudinary), nécessaire pour la supprimer. */
    private String publicId;
    private String url;
    private boolean main;
    private int displayOrder;

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public String getPublicId() {
        return publicId;
    }

    public void setPublicId(String publicId) {
        this.publicId = publicId;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public boolean isMain() {
        return main;
    }

    public void setMain(boolean main) {
        this.main = main;
    }

    public int getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(int displayOrder) {
        this.displayOrder = displayOrder;
    }
}
