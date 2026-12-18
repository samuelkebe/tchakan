package org.tchakan.adapters.driven.repository.security;

import org.springframework.data.jpa.repository.JpaRepository;
import org.tchakan.adapters.entities.security.ProfilAccesEntity;

import java.util.Optional;

public interface ProfilAccesJpaRepository extends JpaRepository<ProfilAccesEntity, Long> {
    Optional<ProfilAccesEntity> findByCode(String code);

    boolean existsByCode(String code);
}
