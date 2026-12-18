package org.tchakan.domain.ports.driven.security;

import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.*;

import java.util.List;
import java.util.Optional;

public interface UtilisateurRepository {
    Utilisateur save(Utilisateur utilisateur);

    Optional<Utilisateur> findById(Long id);

    Optional<Utilisateur> findByLogin(String login);

    List<Utilisateur> findAll();

    void deleteById(Long id);

    boolean existsByLogin(String login);

    boolean existsByEmail(String email);

    boolean existsByProfilId(Long profilId);

    long count();
}
