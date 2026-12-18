package org.tchakan.adapters.driven.repository.catalog;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.adapters.entities.ProduitEntity;
import org.tchakan.adapters.entities.ProduitImageEntity;
import org.tchakan.adapters.entities.ProduitVariantEntity;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.catalog.Produit;
import org.tchakan.domain.ports.driven.catalog.ProduitRepo;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class ProduitRepoImpl implements ProduitRepo {
    private final ProduitJpaRepository ProduitJpa;
    private final ProduitVariantJpaRepository produitVariantJpaRepository;
    private final ProduitImageJpaRepository produitImageJpaRepository;
    private final CategorieJpaRepository categoryJpa;

    public ProduitRepoImpl(ProduitJpaRepository ProduitJpa, ProduitVariantJpaRepository produitVariantJpaRepository,
                           ProduitImageJpaRepository imageJpa, CategorieJpaRepository categoryJpa) {
        this.ProduitJpa = ProduitJpa;
        this.produitVariantJpaRepository = produitVariantJpaRepository;
        this.produitImageJpaRepository = imageJpa;
        this.categoryJpa = categoryJpa;
    }

    @Override
    public Produit save(Produit Produit) {
        return toDomain(ProduitJpa.saveAndFlush(ProduitEntity.toEntity(Produit)));
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Produit> findById(Long id) {
        return ProduitJpa.findById(id).map(this::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Produit> findBySlug(String slug) {
        return ProduitJpa.findBySlug(slug).map(this::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Produit> findAll() {
        return ProduitJpa.findAll(Sort.by("name")).stream().map(this::toDomain).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Produit> findByCategoryId(Long categoryId) {
        return ProduitJpa.findByCategory_IdOrderByNameAsc(categoryId).stream().map(this::toDomain).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Produit> findAvailable() {
        return ProduitJpa.findByAvailableTrueOrderByNameAsc().stream().map(this::toDomain).toList();
    }

    @Override
    public void deleteById(Long id) {
        // Variantes, images et stocks suivent en base (ON DELETE CASCADE).
        ProduitJpa.deleteById(id);
        ProduitJpa.flush();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsBySlug(String slug) {
        return ProduitJpa.existsBySlug(slug);
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByReference(String reference) {
        return ProduitJpa.existsByReference(reference);
    }


    /** Produit complet : ses variantes et ses images sont lues par leurs propres dépôts. */
    private Produit toDomain(ProduitEntity entity) {
        Produit produit = entity.toDomain();
        produit.setVariants(produitVariantJpaRepository.findByProduct_IdOrderByIdAsc(entity.getId()).stream()
                .map(ProduitVariantEntity::toDomain).toList());
        produit.setImages(produitImageJpaRepository.findByProduct_IdOrderByDisplayOrderAscIdAsc(entity.getId()).stream()
                .map(ProduitImageEntity::toDomain).toList());
        return produit;
    }
}
