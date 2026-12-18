package org.tchakan.adapters.driver.rest;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.tchakan.domain.exceptions.BadRequestException;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.catalog.ProductImage;
import org.tchakan.domain.ports.driver.media.MediaPort;
import org.tchakan.domain.requestmodel.media.UploadImageRequest;

import java.io.IOException;
import java.util.List;

/** Photos d'un produit, hébergées sur Cloudinary. */
@RestController
@RequestMapping("/api/v1/products/{productId}/images")
public class MediaController {
    private final MediaPort mediaPort;

    public MediaController(MediaPort mediaPort) {
        this.mediaPort = mediaPort;
    }

    @GetMapping
    @PreAuthorize("hasAuthority('CONSULTER_PRODUITS')")
    public List<ProductImage> list(@PathVariable Long productId) {
        return mediaPort.getProductImages(productId);
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('GERER_PRODUITS')")
    public ProductImage upload(@PathVariable Long productId,
                               @RequestPart("file") MultipartFile file,
                               @RequestParam(defaultValue = "false") boolean main,
                               @RequestParam(required = false) Integer displayOrder) throws IOException {
        if (file.getContentType() == null || !file.getContentType().startsWith("image/")) {
            throw new BadRequestException("Le fichier doit être une image (JPEG, PNG, WebP…)");
        }
        return mediaPort.uploadImage(new UploadImageRequest(productId, file.getBytes(), main, displayOrder));
    }

    @PutMapping("/{imageId}/main")
    @PreAuthorize("hasAuthority('GERER_PRODUITS')")
    public ProductImage setMain(@PathVariable Long productId, @PathVariable Long imageId) {
        return mediaPort.setMainImage(productId, imageId);
    }

    @DeleteMapping("/{imageId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasAuthority('SUPPRIMER_PRODUITS')")
    public void delete(@PathVariable Long productId, @PathVariable Long imageId) {
        boolean belongs = mediaPort.getProductImages(productId).stream().anyMatch(i -> i.getId().equals(imageId));
        if (!belongs) {
            throw new EntityNotFoundException("Image " + imageId + " introuvable pour le produit " + productId);
        }
        mediaPort.deleteImage(imageId);
    }
}
