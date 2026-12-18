package org.tchakan.domain.ports.driver;

import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.Fonctionnalite;
import org.tchakan.domain.model.security.LogAcces;
import org.tchakan.domain.model.security.ProfilAcces;
import org.tchakan.domain.model.security.StrategieCompte;
import org.tchakan.domain.model.security.Utilisateur;
import org.tchakan.domain.requestmodel.security.ChangerMotDePasseRequest;
import org.tchakan.domain.requestmodel.security.CreerUtilisateurRequest;
import org.tchakan.domain.requestmodel.security.ModifierUtilisateurRequest;
import org.tchakan.domain.requestmodel.security.ProfilAccesRequest;
import org.tchakan.domain.requestmodel.security.StrategieCompteRequest;
import org.tchakan.domain.responsemodel.shared.PagedResponse;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Port unique de la sécurité (comme dans Kora) : comptes, profils d'accès, fonctionnalités,
 * stratégies de compte, journal des accès et suivi des connexions.
 * « auteur » est le login de l'utilisateur qui agit.
 */
public interface GererSecuritePort {

    // ------------------------------------------------------------------ utilisateurs

    Utilisateur creerUtilisateur(CreerUtilisateurRequest request, String auteur);

    Utilisateur modifierUtilisateur(Long id, ModifierUtilisateurRequest request, String auteur);

    void supprimerUtilisateur(Long id, String auteur);

    Utilisateur getUtilisateur(Long id);

    Utilisateur getUtilisateurParLogin(String login);

    List<Utilisateur> getUtilisateurs();

    Utilisateur deverrouiller(Long id, String auteur);

    /** Mot de passe temporaire fixé par un administrateur : l'utilisateur devra le changer. */
    Utilisateur reinitialiserMotDePasse(Long id, String nouveauMotDePasse, String auteur);

    /** Changement de son propre mot de passe (vérifie l'ancien et la stratégie de compte). */
    Utilisateur changerMotDePasse(String login, ChangerMotDePasseRequest request, String adresseIp);

    /** Crée le premier super-administrateur si aucun utilisateur n'existe encore. */
    boolean creerSuperAdminInitialSiAucun(String login, String motDePasse, String email);

    // ------------------------------------------------------------------ suivi des connexions

    /** Remet à zéro le compteur d'échecs et journalise la connexion. */
    void enregistrerConnexionReussie(String login, String adresseIp);

    /** Compte l'échec, verrouille le compte au-delà du seuil de sa stratégie et journalise. */
    void enregistrerEchecConnexion(String login, String adresseIp, String motif);

    // ------------------------------------------------------------------ profils d'accès

    List<ProfilAcces> getProfils();

    ProfilAcces getProfil(Long id);

    ProfilAcces creerProfil(ProfilAccesRequest request, String auteur);

    ProfilAcces modifierProfil(Long id, ProfilAccesRequest request, String auteur);

    void supprimerProfil(Long id, String auteur);

    // ------------------------------------------------------------------ fonctionnalités et stratégies

    List<Fonctionnalite> getFonctionnalites();

    List<StrategieCompte> getStrategies();

    StrategieCompte modifierStrategie(Long id, StrategieCompteRequest request, String auteur);

    // ------------------------------------------------------------------ journal des accès

    PagedResponse<LogAcces> rechercherLogsAcces(String auteur, TypeLog type, LocalDateTime debut,
                                                LocalDateTime fin, int page, int taille);
}
