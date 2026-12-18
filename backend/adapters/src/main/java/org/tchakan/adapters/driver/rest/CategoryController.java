package org.tchakan.adapters.driver.rest;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.tchakan.domain.model.catalog.Categorie;
import org.tchakan.domain.ports.driver.catalog.CategoryPort;
import org.tchakan.domain.requestmodel.catalog.CreateCategoryRequest;
import org.tchakan.domain.requestmodel.catalog.UpdateCategoryRequest;

import java.util.List;

@RestController
@RequestMapping("/api/v1/categories")
public class CategoryController {
    private final CategoryPort categoryPort;

    public CategoryController(CategoryPort categoryPort) {
        this.categoryPort = categoryPort;
    }

    @GetMapping
    @PreAuthorize("hasAuthority('CONSULTER_PRODUITS')")
    public List<Categorie> list() {
        return categoryPort.getAllCategories();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('CONSULTER_PRODUITS')")
    public Categorie get(@PathVariable Long id) {
        return categoryPort.getCategoryById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('GERER_PRODUITS')")
    public Categorie create(@Valid @RequestBody CreateCategoryRequest request) {
        return categoryPort.createCategory(request);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('GERER_PRODUITS')")
    public Categorie update(@PathVariable Long id, @Valid @RequestBody UpdateCategoryRequest request) {
        return categoryPort.updateCategory(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasAuthority('SUPPRIMER_PRODUITS')")
    public void delete(@PathVariable Long id) {
        categoryPort.deleteCategory(id);
    }
}
