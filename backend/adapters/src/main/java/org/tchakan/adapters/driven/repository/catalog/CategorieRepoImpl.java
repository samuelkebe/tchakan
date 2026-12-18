package org.tchakan.adapters.driven.repository.catalog;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.adapters.entities.CategoryEntity;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.catalog.Categorie;
import org.tchakan.domain.ports.driven.catalog.CategorieRepo;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class CategorieRepoImpl implements CategorieRepo {
    private final CategorieJpaRepository categoryJpaRepository;

    public CategorieRepoImpl(CategorieJpaRepository categoryJpaRepository) {
        this.categoryJpaRepository = categoryJpaRepository;
    }

    @Override
    public Categorie save(Categorie category) {
        return categoryJpaRepository.saveAndFlush(CategoryEntity.toEntity(category)).toDomain();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Categorie> findById(Long id) {
        return categoryJpaRepository.findById(id).map(CategoryEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Categorie> findBySlug(String slug) {
        return categoryJpaRepository.findBySlug(slug).map(CategoryEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Categorie> findAll() {
        return categoryJpaRepository.findAll(Sort.by("name")).stream().map(CategoryEntity::toDomain).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Categorie> findActive() {
        return categoryJpaRepository.findByActiveTrueOrderByNameAsc().stream().map(CategoryEntity::toDomain).toList();
    }

    @Override
    public void deleteById(Long id) {
        // Les produits de la catégorie passent à categorie_id = NULL (ON DELETE SET NULL).
        categoryJpaRepository.deleteById(id);
        categoryJpaRepository.flush();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsBySlug(String slug) {
        return categoryJpaRepository.existsBySlug(slug);
    }
}
