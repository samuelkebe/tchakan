package org.tchakan.adapters.driven.repository.catalog;

import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.adapters.entities.ProduitVariantEntity;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.catalog.ProduitVariant;
import org.tchakan.domain.ports.driven.catalog.ProduitVariantRepository;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class ProductVariantRepositoryAdapter implements ProduitVariantRepository {
    private final ProduitVariantJpaRepository variantJpa;
    private final ProduitJpaRepository productJpa;

    public ProductVariantRepositoryAdapter(ProduitVariantJpaRepository variantJpa, ProduitJpaRepository productJpa) {
        this.variantJpa = variantJpa;
        this.productJpa = productJpa;
    }

    @Override
    public ProduitVariant save(ProduitVariant variant) {
        if (!productJpa.existsById(variant.getProductId())) {
            throw new EntityNotFoundException("Produit", variant.getProductId());
        }
        return variantJpa.saveAndFlush(ProduitVariantEntity.toEntity(variant)).toDomain();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<ProduitVariant> findById(Long id) {
        return variantJpa.findById(id).map(ProduitVariantEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProduitVariant> findByProductId(Long productId) {
        return variantJpa.findByProduct_IdOrderByIdAsc(productId).stream().map(ProduitVariantEntity::toDomain).toList();
    }

    @Override
    public void deleteById(Long id) {
        // Stock et mouvements de la variante suivent en base (ON DELETE CASCADE).
        variantJpa.deleteById(id);
        variantJpa.flush();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByReference(String reference) {
        return variantJpa.existsByReference(reference);
    }
}
