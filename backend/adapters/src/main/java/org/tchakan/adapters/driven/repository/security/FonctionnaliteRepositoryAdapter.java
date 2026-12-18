package org.tchakan.adapters.driven.repository.security;

import org.tchakan.domain.model.security.*;
import org.tchakan.adapters.entities.security.FonctionnaliteEntity;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.domain.ports.driven.security.FonctionnaliteRepository;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional(readOnly = true)
public class FonctionnaliteRepositoryAdapter implements FonctionnaliteRepository {
    private final FonctionnaliteJpaRepository fonctionnaliteJpa;

    public FonctionnaliteRepositoryAdapter(FonctionnaliteJpaRepository fonctionnaliteJpa) {
        this.fonctionnaliteJpa = fonctionnaliteJpa;
    }

    @Override
    public List<Fonctionnalite> findAll() {
        return fonctionnaliteJpa.findAll(Sort.by("id")).stream().map(FonctionnaliteEntity::toDomain).toList();
    }

    @Override
    public Optional<Fonctionnalite> findByCode(String code) {
        return fonctionnaliteJpa.findByCode(code).map(FonctionnaliteEntity::toDomain);
    }
}
