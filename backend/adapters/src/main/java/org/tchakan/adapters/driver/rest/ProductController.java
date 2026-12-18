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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.tchakan.domain.model.catalog.Produit;
import org.tchakan.domain.model.catalog.ProduitVariant;
import org.tchakan.domain.ports.driver.catalog.ProduitPort;
import org.tchakan.domain.requestmodel.catalog.CreateProductRequest;
import org.tchakan.domain.requestmodel.catalog.UpdateProductRequest;
import org.tchakan.domain.requestmodel.catalog.VariantRequest;

import java.util.List;

@RestController
@RequestMapping("/api/v1/products")
public class ProductController {
    private final ProduitPort productPort;

    public ProductController(ProduitPort productPort) {
        this.productPort = productPort;
    }

    @GetMapping
    @PreAuthorize("hasAuthority('CONSULTER_PRODUITS')")
    public List<Produit> list(@RequestParam(required = false) Long categoryId) {
        return categoryId != null ? productPort.getProduitsByCategory(categoryId) : productPort.getAllProduits();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('CONSULTER_PRODUITS')")
    public Produit get(@PathVariable Long id) {
        return productPort.getProduitById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('GERER_PRODUITS')")
    public Produit create(@Valid @RequestBody CreateProductRequest request) {
        return productPort.createProduit(request);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('GERER_PRODUITS')")
    public Produit update(@PathVariable Long id, @Valid @RequestBody UpdateProductRequest request) {
        return productPort.updateProduit(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasAuthority('SUPPRIMER_PRODUITS')")
    public void delete(@PathVariable Long id) {
        productPort.deleteProduit(id);
    }

    @PostMapping("/{id}/variants")
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('GERER_PRODUITS')")
    public ProduitVariant addVariant(@PathVariable Long id, @Valid @RequestBody VariantRequest request) {
        return productPort.addVariant(id, request);
    }

    @PutMapping("/variants/{variantId}")
    @PreAuthorize("hasAuthority('GERER_PRODUITS')")
    public ProduitVariant updateVariant(@PathVariable Long variantId, @Valid @RequestBody VariantRequest request) {
        return productPort.updateVariant(variantId, request);
    }

    @DeleteMapping("/variants/{variantId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasAuthority('SUPPRIMER_PRODUITS')")
    public void deleteVariant(@PathVariable Long variantId) {
        productPort.deleteVariant(variantId);
    }
}
