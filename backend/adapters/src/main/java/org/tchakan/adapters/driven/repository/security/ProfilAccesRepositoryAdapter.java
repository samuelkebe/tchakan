package org.tchakan.adapters.driven.repository.security;

import org.tchakan.domain.model.security.*;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.adapters.entities.security.ProfilAccesEntity;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.ports.driven.security.ProfilAccesRepository;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Repository
@Transactional
public class ProfilAccesRepositoryAdapter implements ProfilAccesRepository {
    private final ProfilAccesJpaRepository profilJpa;
    private final FonctionnaliteJpaRepository fonctionnaliteJpa;
    private final StrategieCompteJpaRepository strategieJpa;

    public ProfilAccesRepositoryAdapter(ProfilAccesJpaRepository profilJpa,
                                        FonctionnaliteJpaRepository fonctionnaliteJpa,
                                        StrategieCompteJpaRepository strategieJpa) {
        this.profilJpa = profilJpa;
        this.fonctionnaliteJpa = fonctionnaliteJpa;
        this.strategieJpa = strategieJpa;
    }

    @Override
    public ProfilAcces save(ProfilAcces p) {
        ProfilAccesEntity saved = profilJpa.saveAndFlush(ProfilAccesEntity.toEntity(p));
        return profilJpa.findById(saved.getId()).orElseThrow().toDomain();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<ProfilAcces> findById(Long id) {
        return profilJpa.findById(id).map(ProfilAccesEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<ProfilAcces> findByCode(String code) {
        return profilJpa.findByCode(code).map(ProfilAccesEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProfilAcces> findAll() {
        return profilJpa.findAll(Sort.by("id")).stream().map(ProfilAccesEntity::toDomain).toList();
    }

    @Override
    public void deleteById(Long id) {
        profilJpa.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByCode(String code) {
        return profilJpa.existsByCode(code);
    }
}
