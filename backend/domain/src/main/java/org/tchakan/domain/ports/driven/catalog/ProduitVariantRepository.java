package org.tchakan.domain.ports.driven.catalog;

import org.tchakan.domain.model.catalog.ProduitVariant;

import java.util.List;
import java.util.Optional;

public interface ProduitVariantRepository {
    /** La variante doit porter l'id de son produit. */
    ProduitVariant save(ProduitVariant variant);

    Optional<ProduitVariant> findById(Long id);

    List<ProduitVariant> findByProductId(Long productId);

    void deleteById(Long id);

    boolean existsByReference(String reference);
}
