package org.tchakan.adapters.driven.repository.security;

import org.springframework.data.jpa.repository.JpaRepository;
import org.tchakan.adapters.entities.security.FonctionnaliteEntity;

import java.util.Optional;

public interface FonctionnaliteJpaRepository extends JpaRepository<FonctionnaliteEntity, Long> {
    Optional<FonctionnaliteEntity> findByCode(String code);
}
