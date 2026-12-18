package org.tchakan.domain.ports.driven.catalog;

import org.tchakan.domain.model.catalog.Categorie;

import java.util.List;
import java.util.Optional;

public interface CategorieRepo {
    Categorie save(Categorie category);

    Optional<Categorie> findById(Long id);

    Optional<Categorie> findBySlug(String slug);

    List<Categorie> findAll();

    List<Categorie> findActive();

    void deleteById(Long id);

    boolean existsBySlug(String slug);
}
