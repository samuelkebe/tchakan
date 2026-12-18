package org.tchakan.domain.ports.driver.catalog;

import org.tchakan.domain.model.catalog.Produit;
import org.tchakan.domain.model.catalog.ProduitVariant;
import org.tchakan.domain.requestmodel.catalog.CreateProductRequest;
import org.tchakan.domain.requestmodel.catalog.UpdateProductRequest;
import org.tchakan.domain.requestmodel.catalog.VariantRequest;

import java.util.List;

public interface ProduitPort {
    Produit createProduit(CreateProductRequest request);

    Produit updateProduit(Long id, UpdateProductRequest request);

    /** Refusé si le produit figure dans une commande : le rendre indisponible à la place. */
    void deleteProduit(Long id);

    Produit getProduitById(Long id);

    Produit getProduitBySlug(String slug);

    List<Produit> getAllProduits();

    List<Produit> getProduitsByCategory(Long categoryId);

    List<Produit> getAvailableProduits();

    ProduitVariant addVariant(Long ProduitId, VariantRequest request);

    ProduitVariant updateVariant(Long variantId, VariantRequest request);

    /** Refusé si la variante figure dans une commande : la rendre indisponible à la place. */
    void deleteVariant(Long variantId);
}
