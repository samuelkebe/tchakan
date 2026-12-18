package org.tchakan.adapters.driven.repository.security;

import org.springframework.data.jpa.repository.JpaRepository;
import org.tchakan.adapters.entities.security.UtilisateurEntity;

import java.util.Optional;

public interface UtilisateurJpaRepository extends JpaRepository<UtilisateurEntity, Long> {
    Optional<UtilisateurEntity> findByLogin(String login);

    boolean existsByLogin(String login);

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByProfilsId(Long profilId);
}
