package org.tchakan.domain.ports.driven.security;

import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.*;

import java.util.List;
import java.util.Optional;

public interface StrategieCompteRepository {
    StrategieCompte save(StrategieCompte strategie);

    Optional<StrategieCompte> findById(Long id);

    Optional<StrategieCompte> findByLibelle(String libelle);

    List<StrategieCompte> findAll();
}
