package org.tchakan.domain.ports.driven.recipients;

/** Hébergement des photos produits (implémenté avec Cloudinary dans le module adapters). */
public interface CloudinaryPort {
    StoredImage upload(byte[] content, String folder);

    void delete(String publicId);

    record StoredImage(String publicId, String url) {
    }
}
