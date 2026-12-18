package org.tchakan.adapters.driven.repository.catalog;

import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.adapters.entities.ProduitImageEntity;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.catalog.ProductImage;
import org.tchakan.domain.ports.driven.catalog.ProduitImageRepo;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class ProductImageRepoImpl implements ProduitImageRepo {
    private final ProduitImageJpaRepository produitImageJpaRepository;
    private final ProduitJpaRepository produitJpaRepository;

    public ProductImageRepoImpl(ProduitImageJpaRepository produitImageJpaRepository, ProduitJpaRepository produitJpaRepository) {
        this.produitImageJpaRepository = produitImageJpaRepository;
        this.produitJpaRepository = produitJpaRepository;
    }

    @Override
    public ProductImage save(ProductImage image) {
        return produitImageJpaRepository.saveAndFlush(ProduitImageEntity.toEntity(image)).toDomain();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<ProductImage> findById(Long id) {
        return produitImageJpaRepository.findById(id).map(ProduitImageEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductImage> findByProductId(Long productId) {
        return produitImageJpaRepository.findByProduct_IdOrderByDisplayOrderAscIdAsc(productId).stream()
                .map(ProduitImageEntity::toDomain).toList();
    }

    @Override
    public void deleteById(Long id) {
        produitImageJpaRepository.deleteById(id);
        produitImageJpaRepository.flush();
    }
}
