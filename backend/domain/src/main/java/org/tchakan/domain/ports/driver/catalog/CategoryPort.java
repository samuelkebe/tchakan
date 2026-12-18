package org.tchakan.domain.ports.driver.catalog;

import org.tchakan.domain.model.catalog.Categorie;
import org.tchakan.domain.requestmodel.catalog.CreateCategoryRequest;
import org.tchakan.domain.requestmodel.catalog.UpdateCategoryRequest;

import java.util.List;

public interface CategoryPort {
    Categorie createCategory(CreateCategoryRequest request);

    Categorie updateCategory(Long id, UpdateCategoryRequest request);

    /** Les produits de la catégorie sont conservés, sans catégorie. */
    void deleteCategory(Long id);

    Categorie getCategoryById(Long id);

    Categorie getCategoryBySlug(String slug);

    List<Categorie> getAllCategories();

    List<Categorie> getActiveCategories();
}
