package org.tchakan.adapters.driven.repository.security;

import org.tchakan.domain.model.security.*;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.adapters.entities.security.StrategieCompteEntity;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.ports.driven.security.StrategieCompteRepository;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class StrategieCompteRepositoryAdapter implements StrategieCompteRepository {
    private final StrategieCompteJpaRepository strategieJpa;

    public StrategieCompteRepositoryAdapter(StrategieCompteJpaRepository strategieJpa) {
        this.strategieJpa = strategieJpa;
    }

    @Override
    public StrategieCompte save(StrategieCompte s) {
        s.recalculer();
        return strategieJpa.saveAndFlush(StrategieCompteEntity.toEntity(s)).toDomain();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<StrategieCompte> findById(Long id) {
        return strategieJpa.findById(id).map(StrategieCompteEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<StrategieCompte> findByLibelle(String libelle) {
        return strategieJpa.findByLibelle(libelle).map(StrategieCompteEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public List<StrategieCompte> findAll() {
        return strategieJpa.findAll(Sort.by("id")).stream().map(StrategieCompteEntity::toDomain).toList();
    }
}
