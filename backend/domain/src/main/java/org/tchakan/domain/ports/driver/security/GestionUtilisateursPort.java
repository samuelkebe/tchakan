package org.tchakan.domain.ports.driver.security;

import org.tchakan.domain.model.enums.TypeLog;
import org.tchakan.domain.model.security.*;

import org.tchakan.domain.requestmodel.security.ChangerMotDePasseRequest;
import org.tchakan.domain.requestmodel.security.CreerUtilisateurRequest;
import org.tchakan.domain.requestmodel.security.ModifierUtilisateurRequest;

import java.util.List;

/** Gestion des comptes du back-office. « auteur » est le login de l'utilisateur qui agit. */
public interface GestionUtilisateursPort {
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
}
