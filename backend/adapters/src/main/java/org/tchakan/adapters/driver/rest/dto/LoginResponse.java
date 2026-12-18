package org.tchakan.adapters.driver.rest.dto;

/**
 * Réponse de connexion. Si changementMotDePasseRequis est vrai, le front doit afficher le
 * formulaire de changement de mot de passe : aucune autre route protégée n'est accessible avant.
 */
public record LoginResponse(
        String accessToken,
        String refreshToken,
        String tokenType,
        long expiresIn,
        boolean changementMotDePasseRequis,
        Long joursAvantExpirationMotDePasse,
        String pageAccueil,
        UtilisateurResponse utilisateur) {
}
