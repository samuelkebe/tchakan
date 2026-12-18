package org.tchakan.domain.ports.driver.security;

import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.*;

import org.tchakan.domain.requestmodel.security.ProfilAccesRequest;
import org.tchakan.domain.requestmodel.security.StrategieCompteRequest;

import java.util.List;

public interface GestionProfilsPort {
    List<ProfilAcces> getProfils();

    ProfilAcces getProfil(Long id);

    ProfilAcces creerProfil(ProfilAccesRequest request, String auteur);

    ProfilAcces modifierProfil(Long id, ProfilAccesRequest request, String auteur);

    void supprimerProfil(Long id, String auteur);

    List<Fonctionnalite> getFonctionnalites();

    List<StrategieCompte> getStrategies();

    StrategieCompte modifierStrategie(Long id, StrategieCompteRequest request, String auteur);
}
