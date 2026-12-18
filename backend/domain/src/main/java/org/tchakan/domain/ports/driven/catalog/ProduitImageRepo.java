package org.tchakan.domain.ports.driven.catalog;

import org.tchakan.domain.model.catalog.ProductImage;

import java.util.List;
import java.util.Optional;

public interface ProduitImageRepo {
    /** L'image doit porter l'id de son produit. */
    ProductImage save(ProductImage image);

    Optional<ProductImage> findById(Long id);

    List<ProductImage> findByProductId(Long productId);

    void deleteById(Long id);
}
