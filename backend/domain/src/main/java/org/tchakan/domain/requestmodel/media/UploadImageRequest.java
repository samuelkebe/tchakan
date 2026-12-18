package org.tchakan.domain.requestmodel.media;

/** Photo à envoyer chez l'hébergeur puis à rattacher au produit. */
public record UploadImageRequest(Long productId, byte[] content, boolean main, Integer displayOrder) {
}
