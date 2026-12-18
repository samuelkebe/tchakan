package org.tchakan.domain.services.catalog;

import org.tchakan.domain.ddd.DomainService;
import org.tchakan.domain.exceptions.BadRequestException;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.catalog.Categorie;
import org.tchakan.domain.model.shared.Slugs;
import org.tchakan.domain.ports.driven.catalog.CategorieRepo;
import org.tchakan.domain.ports.driver.catalog.CategoryPort;
import org.tchakan.domain.requestmodel.catalog.CreateCategoryRequest;
import org.tchakan.domain.requestmodel.catalog.UpdateCategoryRequest;

import java.util.List;

@DomainService
public class CategoryService implements CategoryPort {
    private final CategorieRepo categoryRepository;

    public CategoryService(CategorieRepo categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Override
    public Categorie createCategory(CreateCategoryRequest request) {
        String slug = request.slug() != null ? request.slug() : Slugs.slugify(request.name());
        if (slug.isEmpty()) {
            throw new BadRequestException("Impossible de déduire un slug de ce nom");
        }
        if (categoryRepository.existsBySlug(slug)) {
            throw new BadRequestException("Une catégorie utilise déjà le slug « " + slug + " »");
        }
        Categorie category = new Categorie();
        category.setName(request.name().trim());
        category.setSlug(slug);
        category.setDescription(request.description());
        category.setActive(request.active() == null || request.active());
        return categoryRepository.save(category);
    }

    @Override
    public Categorie updateCategory(Long id, UpdateCategoryRequest request) {
        Categorie category = getCategoryById(id);
        if (request.name() != null) {
            category.setName(request.name().trim());
        }
        if (request.slug() != null && !request.slug().equals(category.getSlug())) {
            if (categoryRepository.existsBySlug(request.slug())) {
                throw new BadRequestException("Une catégorie utilise déjà le slug « " + request.slug() + " »");
            }
            category.setSlug(request.slug());
        }
        if (request.description() != null) {
            category.setDescription(request.description());
        }
        if (request.active() != null) {
            category.setActive(request.active());
        }
        return categoryRepository.save(category);
    }

    @Override
    public void deleteCategory(Long id) {
        getCategoryById(id);
        categoryRepository.deleteById(id);
    }

    @Override
    public Categorie getCategoryById(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Catégorie", id));
    }

    @Override
    public Categorie getCategoryBySlug(String slug) {
        return categoryRepository.findBySlug(slug)
                .orElseThrow(() -> new EntityNotFoundException("Catégorie", slug));
    }

    @Override
    public List<Categorie> getAllCategories() {
        return categoryRepository.findAll();
    }

    @Override
    public List<Categorie> getActiveCategories() {
        return categoryRepository.findActive();
    }
}
