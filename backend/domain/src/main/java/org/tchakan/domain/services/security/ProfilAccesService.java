package org.tchakan.domain.services.security;

import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.*;

import org.tchakan.domain.ddd.DomainService;
import org.tchakan.domain.exceptions.BadRequestException;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.ports.driven.security.FonctionnaliteRepository;
import org.tchakan.domain.ports.driven.security.LogAccesRepository;
import org.tchakan.domain.ports.driven.security.ProfilAccesRepository;
import org.tchakan.domain.ports.driven.security.StrategieCompteRepository;
import org.tchakan.domain.ports.driven.security.UtilisateurRepository;
import org.tchakan.domain.ports.driver.security.GestionProfilsPort;
import org.tchakan.domain.requestmodel.security.ProfilAccesRequest;
import org.tchakan.domain.requestmodel.security.StrategieCompteRequest;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@DomainService
public class ProfilAccesService implements GestionProfilsPort {
    private static final String ENTITE = "Profil d'accès";

    private final ProfilAccesRepository profilAccesRepository;
    private final FonctionnaliteRepository fonctionnaliteRepository;
    private final StrategieCompteRepository strategieCompteRepository;
    private final UtilisateurRepository utilisateurRepository;
    private final LogAccesRepository logAccesRepository;

    public ProfilAccesService(ProfilAccesRepository profilAccesRepository,
                              FonctionnaliteRepository fonctionnaliteRepository,
                              StrategieCompteRepository strategieCompteRepository,
                              UtilisateurRepository utilisateurRepository,
                              LogAccesRepository logAccesRepository) {
        this.profilAccesRepository = profilAccesRepository;
        this.fonctionnaliteRepository = fonctionnaliteRepository;
        this.strategieCompteRepository = strategieCompteRepository;
        this.utilisateurRepository = utilisateurRepository;
        this.logAccesRepository = logAccesRepository;
    }

    @Override
    public List<ProfilAcces> getProfils() {
        return profilAccesRepository.findAll();
    }

    @Override
    public ProfilAcces getProfil(Long id) {
        return profilAccesRepository.findById(id).orElseThrow(() -> new EntityNotFoundException(ENTITE, id));
    }

    @Override
    public ProfilAcces creerProfil(ProfilAccesRequest request, String auteur) {
        if (profilAccesRepository.existsByCode(request.code())) {
            throw new BadRequestException("Ce code de profil existe déjà");
        }
        ProfilAcces profil = new ProfilAcces();
        profil.setCode(request.code());
        appliquer(profil, request);
        ProfilAcces cree = profilAccesRepository.save(profil);
        journaliser("Création de profil", "%s a créé le profil %s".formatted(auteur, profil.getCode()), auteur);
        return cree;
    }

    @Override
    public ProfilAcces modifierProfil(Long id, ProfilAccesRequest request, String auteur) {
        ProfilAcces profil = getProfil(id);
        refuserSiSuperAdmin(profil);
        if (!profil.getCode().equals(request.code())) {
            if (profilAccesRepository.existsByCode(request.code())) {
                throw new BadRequestException("Ce code de profil existe déjà");
            }
            profil.setCode(request.code());
        }
        appliquer(profil, request);
        ProfilAcces modifie = profilAccesRepository.save(profil);
        journaliser("Modification de profil", "%s a modifié le profil %s".formatted(auteur, profil.getCode()), auteur);
        return modifie;
    }

    @Override
    public void supprimerProfil(Long id, String auteur) {
        ProfilAcces profil = getProfil(id);
        refuserSiSuperAdmin(profil);
        if (utilisateurRepository.existsByProfilId(id)) {
            throw new BadRequestException("Ce profil est attribué à des utilisateurs : retirez-le-leur d'abord");
        }
        profilAccesRepository.deleteById(id);
        journaliser("Suppression de profil", "%s a supprimé le profil %s".formatted(auteur, profil.getCode()), auteur);
    }

    @Override
    public List<Fonctionnalite> getFonctionnalites() {
        return fonctionnaliteRepository.findAll();
    }

    @Override
    public List<StrategieCompte> getStrategies() {
        return strategieCompteRepository.findAll();
    }

    @Override
    public StrategieCompte modifierStrategie(Long id, StrategieCompteRequest r, String auteur) {
        StrategieCompte s = strategieCompteRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Stratégie de compte", id));
        if (r.nbMajuscules() + r.nbChiffres() + r.nbCaracteresSpeciaux() > r.longueurMinimale()) {
            throw new BadRequestException("Les caractères exigés dépassent la longueur minimale");
        }
        s.setLongueurMinimalePassword(r.longueurMinimale());
        s.setNbreCaractereMajuscule(r.nbMajuscules());
        s.setNbrChiffre(r.nbChiffres());
        s.setNbrCaractereSpeciaux(r.nbCaracteresSpeciaux());
        s.setNbrTentativeEchec(r.nbTentativesMax());
        s.setDureeVerrouillageMinutes(r.dureeVerrouillageMinutes());
        s.setDureeValiditePassword(r.dureeValiditeJours());
        s.setDureeAlertePassword(r.dureeAlerteJours());
        s.recalculer();
        StrategieCompte modifiee = strategieCompteRepository.save(s);
        journaliser("Modification de stratégie", "%s a modifié la stratégie %s".formatted(auteur, s.getLibelle()), auteur);
        return modifiee;
    }

    private void appliquer(ProfilAcces profil, ProfilAccesRequest request) {
        profil.setLibelle(request.libelle().trim());
        profil.setDescription(request.description());
        profil.setStatutActif(request.actif() == null || request.actif());

        Set<Fonctionnalite> fonctionnalites = new HashSet<>();
        for (String code : request.fonctionnalites()) {
            fonctionnalites.add(fonctionnaliteRepository.findByCode(code)
                    .orElseThrow(() -> new BadRequestException("Fonctionnalité inconnue : " + code)));
        }
        profil.setFonctionnalites(fonctionnalites);

        if (request.fonctionnaliteAccueil() == null || request.fonctionnaliteAccueil().isBlank()) {
            profil.setFonctionnaliteAccueil(null);
        } else {
            profil.setFonctionnaliteAccueil(fonctionnalites.stream()
                    .filter(f -> f.getCode().equals(request.fonctionnaliteAccueil()))
                    .findFirst()
                    .orElseThrow(() -> new BadRequestException(
                            "La page d'accueil doit faire partie des fonctionnalités du profil")));
        }

        profil.setStrategieCompte(request.strategieCompteId() == null ? null
                : strategieCompteRepository.findById(request.strategieCompteId())
                .orElseThrow(() -> new BadRequestException("Stratégie de compte inconnue : " + request.strategieCompteId())));
    }

    /** Le profil SUPER_ADMIN est maintenu par les migrations : il garde toujours tous les droits. */
    private static void refuserSiSuperAdmin(ProfilAcces profil) {
        if (profil.isSuperAdmin()) {
            throw new BadRequestException("Le profil SUPER_ADMIN ne peut être ni modifié ni supprimé");
        }
    }

    private void journaliser(String libelle, String description, String auteur) {
        logAccesRepository.save(LogAcces.of(TypeLog.INFO, libelle, description, auteur, null));
    }
}
