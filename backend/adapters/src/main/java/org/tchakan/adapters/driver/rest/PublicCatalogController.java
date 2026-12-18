package org.tchakan.adapters.driver.rest;

import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.tchakan.adapters.driver.rest.dto.PublicProduct;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.catalog.Categorie;
import org.tchakan.domain.model.catalog.Produit;
import org.tchakan.domain.model.inventory.Stock;
import org.tchakan.domain.ports.driver.catalog.CategoryPort;
import org.tchakan.domain.ports.driver.catalog.ProduitPort;
import org.tchakan.domain.ports.driver.inventory.StockPort;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Catalogue public, sans authentification, pour le site Next.js : catégories actives et
 * produits disponibles uniquement, avec la quantité en stock de chaque variante.
 */
@RestController
@RequestMapping("/api/v1/public")
@Tag(name = "Site public")
public class PublicCatalogController {
    private final CategoryPort categoryPort;
    private final ProduitPort productPort;
    private final StockPort stockPort;

    public PublicCatalogController(CategoryPort categoryPort, ProduitPort productPort, StockPort stockPort) {
        this.categoryPort = categoryPort;
        this.productPort = productPort;
        this.stockPort = stockPort;
    }

    @GetMapping("/categories")
    public List<Categorie> categories() {
        return categoryPort.getActiveCategories();
    }

    /** category = slug de catégorie (ex. casquettes), facultatif. */
    @GetMapping("/products")
    public List<PublicProduct> products(@RequestParam(required = false) String category) {
        Map<Long, Integer> stock = stockParVariante();
        return productPort.getAvailableProduits().stream()
                .filter(p -> p.getCategory() == null || p.getCategory().isActive())
                .filter(p -> category == null || (p.getCategory() != null && category.equals(p.getCategory().getSlug())))
                .map(p -> PublicProduct.from(p, stock))
                .toList();
    }

    @GetMapping("/products/{slug}")
    public PublicProduct product(@PathVariable String slug) {
        Produit product = productPort.getProduitBySlug(slug);
        if (!product.isAvailable()) {
            throw new EntityNotFoundException("Produit", slug);
        }
        return PublicProduct.from(product, stockParVariante());
    }

    private Map<Long, Integer> stockParVariante() {
        return stockPort.getAllStock().stream()
                .filter(s -> s.getVariant() != null && s.getVariant().getId() != null)
                .collect(Collectors.toMap(s -> s.getVariant().getId(), Stock::getQuantity, Integer::sum));
    }
}
