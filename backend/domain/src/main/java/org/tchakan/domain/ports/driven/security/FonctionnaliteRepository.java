package org.tchakan.domain.ports.driven.security;

import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.*;

import java.util.List;
import java.util.Optional;

/** Les fonctionnalités sont fixées par les migrations : lecture seule. */
public interface FonctionnaliteRepository {
    List<Fonctionnalite> findAll();

    Optional<Fonctionnalite> findByCode(String code);
}
