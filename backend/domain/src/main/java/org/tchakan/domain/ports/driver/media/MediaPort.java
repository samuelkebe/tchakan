package org.tchakan.domain.ports.driver.media;

import org.tchakan.domain.model.catalog.ProductImage;
import org.tchakan.domain.requestmodel.media.UploadImageRequest;

import java.util.List;

public interface MediaPort {
    ProductImage uploadImage(UploadImageRequest request);

    void deleteImage(Long imageId);

    ProductImage setMainImage(Long productId, Long imageId);

    List<ProductImage> getProductImages(Long productId);
}
