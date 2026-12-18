package org.tchakan.domain.services.media;

import org.tchakan.domain.ddd.DomainService;
import org.tchakan.domain.exceptions.BadRequestException;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.catalog.ProductImage;
import org.tchakan.domain.ports.driven.catalog.ProduitImageRepo;
import org.tchakan.domain.ports.driven.catalog.ProduitRepo;
import org.tchakan.domain.ports.driven.recipients.CloudinaryPort;
import org.tchakan.domain.ports.driver.media.MediaPort;
import org.tchakan.domain.requestmodel.media.UploadImageRequest;

import java.util.List;

@DomainService
public class MediaService implements MediaPort {
    static final String FOLDER = "tchakan/produits/";

    private final ProduitRepo productRepository;
    private final ProduitImageRepo imageRepository;
    private final CloudinaryPort imageStorage;

    public MediaService(ProduitRepo productRepository, ProduitImageRepo imageRepository,
                        CloudinaryPort imageStorage) {
        this.productRepository = productRepository;
        this.imageRepository = imageRepository;
        this.imageStorage = imageStorage;
    }

    @Override
    public ProductImage uploadImage(UploadImageRequest request) {
        if (request.productId() == null || productRepository.findById(request.productId()).isEmpty()) {
            throw new EntityNotFoundException("Produit", request.productId());
        }
        if (request.content() == null || request.content().length == 0) {
            throw new BadRequestException("Le fichier image est vide");
        }
        List<ProductImage> existing = imageRepository.findByProductId(request.productId());
        boolean main = request.main() || existing.isEmpty();

        CloudinaryPort.StoredImage stored = imageStorage.upload(request.content(), FOLDER + request.productId());

        if (main) {
            unsetMain(existing);
        }
        ProductImage image = new ProductImage();
        image.setProductId(request.productId());
        image.setPublicId(stored.publicId());
        image.setUrl(stored.url());
        image.setMain(main);
        image.setDisplayOrder(request.displayOrder() != null ? request.displayOrder() : existing.size());
        return imageRepository.save(image);
    }

    @Override
    public void deleteImage(Long imageId) {
        ProductImage image = imageRepository.findById(imageId)
                .orElseThrow(() -> new EntityNotFoundException("Image", imageId));
        imageRepository.deleteById(imageId);
        if (image.isMain()) {
            imageRepository.findByProductId(image.getProductId()).stream().findFirst().ifPresent(next -> {
                next.setMain(true);
                imageRepository.save(next);
            });
        }
        imageStorage.delete(image.getPublicId());
    }

    @Override
    public ProductImage setMainImage(Long productId, Long imageId) {
        List<ProductImage> images = imageRepository.findByProductId(productId);
        ProductImage target = images.stream().filter(i -> i.getId().equals(imageId)).findFirst()
                .orElseThrow(() -> new EntityNotFoundException("Image " + imageId + " introuvable pour le produit " + productId));
        unsetMain(images);
        target.setMain(true);
        return imageRepository.save(target);
    }

    @Override
    public List<ProductImage> getProductImages(Long productId) {
        return imageRepository.findByProductId(productId);
    }

    private void unsetMain(List<ProductImage> images) {
        images.stream().filter(ProductImage::isMain).forEach(i -> {
            i.setMain(false);
            imageRepository.save(i);
        });
    }
}
