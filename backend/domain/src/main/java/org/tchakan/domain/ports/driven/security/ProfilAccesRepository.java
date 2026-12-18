package org.tchakan.domain.ports.driven.security;

import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.*;

import java.util.List;
import java.util.Optional;

public interface ProfilAccesRepository {
    ProfilAcces save(ProfilAcces profil);

    Optional<ProfilAcces> findById(Long id);

    Optional<ProfilAcces> findByCode(String code);

    List<ProfilAcces> findAll();

    void deleteById(Long id);

    boolean existsByCode(String code);
}
