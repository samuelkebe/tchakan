package org.tchakan.adapters.driver.rest;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.catalog.Categorie;
import org.tchakan.domain.model.catalog.Produit;
import org.tchakan.domain.ports.driver.catalog.CategoryPort;
import org.tchakan.domain.ports.driver.catalog.ProduitPort;

import java.util.List;

/**
 * Catalogue public, sans authentification, pour le site Next.js : catégories actives et
 * produits disponibles uniquement (ni stock, ni produits masqués).
 */
@RestController
@RequestMapping("/api/v1/public")
public class PublicCatalogController {
    private final CategoryPort categoryPort;
    private final ProduitPort productPort;

    public PublicCatalogController(CategoryPort categoryPort, ProduitPort productPort) {
        this.categoryPort = categoryPort;
        this.productPort = productPort;
    }

    @GetMapping("/categories")
    public List<Categorie> categories() {
        return categoryPort.getActiveCategories();
    }

    /** category = slug de catégorie (ex. casquettes), facultatif. */
    @GetMapping("/products")
    public List<Produit> products(@RequestParam(required = false) String category) {
        return productPort.getAvailableProduits().stream()
                .filter(p -> p.getCategory() == null || p.getCategory().isActive())
                .filter(p -> category == null || (p.getCategory() != null && category.equals(p.getCategory().getSlug())))
                .toList();
    }

    @GetMapping("/products/{slug}")
    public Produit product(@PathVariable String slug) {
        Produit product = productPort.getProduitBySlug(slug);
        if (!product.isAvailable()) {
            throw new EntityNotFoundException("Produit", slug);
        }
        return product;
    }
}
