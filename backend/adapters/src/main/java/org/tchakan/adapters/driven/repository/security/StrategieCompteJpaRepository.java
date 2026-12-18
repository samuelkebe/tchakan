package org.tchakan.adapters.driven.repository.security;

import org.springframework.data.jpa.repository.JpaRepository;
import org.tchakan.adapters.entities.security.StrategieCompteEntity;

import java.util.Optional;

public interface StrategieCompteJpaRepository extends JpaRepository<StrategieCompteEntity, Long> {
    Optional<StrategieCompteEntity> findByLibelle(String libelle);
}
