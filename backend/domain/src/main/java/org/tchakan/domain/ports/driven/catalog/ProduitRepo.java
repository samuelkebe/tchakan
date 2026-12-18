package org.tchakan.domain.ports.driven.catalog;

import org.tchakan.domain.model.catalog.Produit;
import org.tchakan.domain.model.catalog.Produit;

import java.util.List;
import java.util.Optional;

/**
 * Enregistre les champs du produit et sa catégorie. Variantes et images ont leurs propres
 * dépôts ; elles sont renvoyées (triées) à la lecture.
 */
public interface ProduitRepo {
    Produit save(Produit Produit);

    Optional<Produit> findById(Long id);

    Optional<Produit> findBySlug(String slug);

    List<Produit> findAll();

    List<Produit> findByCategoryId(Long categoryId);

    List<Produit> findAvailable();

    void deleteById(Long id);

    boolean existsBySlug(String slug);

    boolean existsByReference(String reference);
}
