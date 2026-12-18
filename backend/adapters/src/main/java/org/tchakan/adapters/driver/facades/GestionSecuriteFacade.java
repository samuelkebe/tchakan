package org.tchakan.adapters.driver.facades;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Component;
import org.tchakan.adapters.driver.rest.dto.UtilisateurResponse;
import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.Fonctionnalite;
import org.tchakan.domain.model.security.LogAcces;
import org.tchakan.domain.model.security.ProfilAcces;
import org.tchakan.domain.model.security.StrategieCompte;
import org.tchakan.domain.ports.driver.GererSecuritePort;
import org.tchakan.domain.requestmodel.security.CreerUtilisateurRequest;
import org.tchakan.domain.requestmodel.security.ModifierUtilisateurRequest;
import org.tchakan.domain.requestmodel.security.ProfilAccesRequest;
import org.tchakan.domain.requestmodel.security.StrategieCompteRequest;
import org.tchakan.domain.responsemodel.shared.PagedResponse;

import java.time.LocalDateTime;
import java.util.List;

import static org.tchakan.adapters.driver.facades.AuthFacade.loginConnecte;

/**
 * Facade de gestion de la sécurité (sur le modèle de la GestionSecuriteFacade de Kora).
 * Chaque méthode porte son droit (@PreAuthorize) : tout appelant passe par ce contrôle,
 * et l'auteur des actions est lu dans le contexte de sécurité, pas fourni par l'appelant.
 */
@Component
public class GestionSecuriteFacade {
    private static final String GERER_UTILISATEURS = "hasAuthority('GERER_UTILISATEURS')";
    private static final String GERER_PROFILS = "hasAuthority('GERER_PROFILS')";
    private static final String CONSULTER_PROFILS = "hasAnyAuthority('GERER_PROFILS', 'GERER_UTILISATEURS')";
    private static final String CONSULTER_JOURNAL = "hasAuthority('CONSULTER_JOURNAL')";

    private final GererSecuritePort gererSecurite;

    public GestionSecuriteFacade(GererSecuritePort gererSecurite) {
        this.gererSecurite = gererSecurite;
    }

    // ------------------------------------------------------------------ utilisateurs

    @PreAuthorize(GERER_UTILISATEURS)
    public List<UtilisateurResponse> getUtilisateurs() {
        return gererSecurite.getUtilisateurs().stream().map(UtilisateurResponse::from).toList();
    }

    @PreAuthorize(GERER_UTILISATEURS)
    public UtilisateurResponse getUtilisateur(Long id) {
        return UtilisateurResponse.from(gererSecurite.getUtilisateur(id));
    }

    @PreAuthorize(GERER_UTILISATEURS)
    public UtilisateurResponse creerUtilisateur(CreerUtilisateurRequest request) {
        return UtilisateurResponse.from(gererSecurite.creerUtilisateur(request, loginConnecte()));
    }

    @PreAuthorize(GERER_UTILISATEURS)
    public UtilisateurResponse modifierUtilisateur(Long id, ModifierUtilisateurRequest request) {
        return UtilisateurResponse.from(gererSecurite.modifierUtilisateur(id, request, loginConnecte()));
    }

    @PreAuthorize(GERER_UTILISATEURS)
    public void supprimerUtilisateur(Long id) {
        gererSecurite.supprimerUtilisateur(id, loginConnecte());
    }

    @PreAuthorize(GERER_UTILISATEURS)
    public UtilisateurResponse deverrouiller(Long id) {
        return UtilisateurResponse.from(gererSecurite.deverrouiller(id, loginConnecte()));
    }

    @PreAuthorize(GERER_UTILISATEURS)
    public UtilisateurResponse reinitialiserMotDePasse(Long id, String nouveauMotDePasse) {
        return UtilisateurResponse.from(
                gererSecurite.reinitialiserMotDePasse(id, nouveauMotDePasse, loginConnecte()));
    }

    // ------------------------------------------------------------------ profils d'accès

    @PreAuthorize(CONSULTER_PROFILS)
    public List<ProfilAcces> getProfils() {
        return gererSecurite.getProfils();
    }

    @PreAuthorize(CONSULTER_PROFILS)
    public ProfilAcces getProfil(Long id) {
        return gererSecurite.getProfil(id);
    }

    @PreAuthorize(GERER_PROFILS)
    public ProfilAcces creerProfil(ProfilAccesRequest request) {
        return gererSecurite.creerProfil(request, loginConnecte());
    }

    @PreAuthorize(GERER_PROFILS)
    public ProfilAcces modifierProfil(Long id, ProfilAccesRequest request) {
        return gererSecurite.modifierProfil(id, request, loginConnecte());
    }

    @PreAuthorize(GERER_PROFILS)
    public void supprimerProfil(Long id) {
        gererSecurite.supprimerProfil(id, loginConnecte());
    }

    // ------------------------------------------------------------------ fonctionnalités et stratégies

    @PreAuthorize(CONSULTER_PROFILS)
    public List<Fonctionnalite> getFonctionnalites() {
        return gererSecurite.getFonctionnalites();
    }

    @PreAuthorize(GERER_PROFILS)
    public List<StrategieCompte> getStrategies() {
        return gererSecurite.getStrategies();
    }

    @PreAuthorize(GERER_PROFILS)
    public StrategieCompte modifierStrategie(Long id, StrategieCompteRequest request) {
        return gererSecurite.modifierStrategie(id, request, loginConnecte());
    }

    // ------------------------------------------------------------------ journal des accès

    @PreAuthorize(CONSULTER_JOURNAL)
    public PagedResponse<LogAcces> rechercherLogsAcces(String login, TypeLog type, LocalDateTime debut,
                                                       LocalDateTime fin, int page, int taille) {
        return gererSecurite.rechercherLogsAcces(login, type, debut, fin, page, taille);
    }
}
