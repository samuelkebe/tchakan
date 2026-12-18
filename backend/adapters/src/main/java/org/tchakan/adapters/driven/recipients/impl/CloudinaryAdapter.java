package org.tchakan.adapters.driven.recipients.impl;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.tchakan.adapters.driver.exception.ImageStorageException;
import org.tchakan.domain.ports.driven.recipients.CloudinaryPort;

import java.util.Map;

@Component
public class CloudinaryAdapter implements CloudinaryPort {
    private static final Logger log = LoggerFactory.getLogger(CloudinaryAdapter.class);

    private final Cloudinary cloudinary;

    public CloudinaryAdapter(Cloudinary cloudinary) {
        this.cloudinary = cloudinary;
    }

    @Override
    public StoredImage upload(byte[] content, String folder) {
        ensureConfigured();
        try {
            Map<?, ?> result = cloudinary.uploader().upload(content, ObjectUtils.asMap(
                    "folder", folder,
                    "resource_type", "image"));
            return new StoredImage((String) result.get("public_id"), (String) result.get("secure_url"));
        } catch (Exception e) {
            throw new ImageStorageException("L'envoi de l'image vers Cloudinary a échoué", e);
        }
    }

    /** Suppression « au mieux » : une image orpheline chez Cloudinary ne doit pas bloquer l'opération. */
    @Override
    public void delete(String publicId) {
        if (publicId == null || cloudinary.config.cloudName == null || cloudinary.config.cloudName.isBlank()) {
            return;
        }
        try {
            cloudinary.uploader().destroy(publicId, ObjectUtils.emptyMap());
        } catch (Exception e) {
            log.warn("Image Cloudinary {} non supprimée : {}", publicId, e.getMessage());
        }
    }

    private void ensureConfigured() {
        if (cloudinary.config.cloudName == null || cloudinary.config.cloudName.isBlank()) {
            throw new ImageStorageException("Cloudinary n'est pas configuré (CLOUDINARY_CLOUD_NAME, "
                    + "CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET)", null);
        }
    }
}
