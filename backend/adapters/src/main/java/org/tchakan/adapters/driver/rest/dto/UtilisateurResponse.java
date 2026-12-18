package org.tchakan.adapters.driver.rest.dto;

import org.tchakan.domain.model.security.*;
import java.time.LocalDateTime;
import java.util.Set;
import java.util.TreeSet;
import java.util.stream.Collectors;

/** Utilisateur tel qu'exposé par l'API : jamais le hachage du mot de passe. */
public record UtilisateurResponse(
        Long id,
        String login,
        String email,
        String nom,
        String prenom,
        String telephone,
        boolean actif,
        boolean verrouille,
        LocalDateTime verrouilleJusquA,
        int nbTentativesEchouees,
        LocalDateTime dateDerniereConnexion,
        boolean changementMotDePasseRequis,
        LocalDateTime dateExpirationMotDePasse,
        Set<String> profils,
        Set<String> fonctionnalites,
        LocalDateTime dateCreation,
        LocalDateTime dateModification) {

    public static UtilisateurResponse from(Utilisateur u) {
        LocalDateTime maintenant = LocalDateTime.now();
        boolean verrouille = u.isVerrouille(maintenant);
        return new UtilisateurResponse(u.getId(), u.getLogin(), u.getEmail(), u.getNom(), u.getPrenom(),
                u.getTelephone(), u.isActif(), verrouille, verrouille ? u.getVerrouilleJusquA() : null,
                u.getNbTentativesEchouees(), u.getDateDernConnexion(), u.doitChangerMotDePasse(maintenant),
                u.getDatePasswordExpire(),
                u.getProfils().stream().map(ProfilAcces::getCode).collect(Collectors.toCollection(TreeSet::new)),
                u.getCodesFonctionnalites(), u.getCreatedAt(), u.getDateDernModification());
    }
}
