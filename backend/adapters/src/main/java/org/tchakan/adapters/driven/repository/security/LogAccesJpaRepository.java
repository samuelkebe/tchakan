package org.tchakan.adapters.driven.repository.security;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.tchakan.adapters.entities.security.LogAccesEntity;

public interface LogAccesJpaRepository extends JpaRepository<LogAccesEntity, Long>, JpaSpecificationExecutor<LogAccesEntity> {
}
