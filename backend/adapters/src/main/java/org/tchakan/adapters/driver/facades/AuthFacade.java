package org.tchakan.adapters.driver.facades;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.LockedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.tchakan.adapters.config.security.JwtTokenProvider;
import org.tchakan.adapters.driver.rest.dto.LoginResponse;
import org.tchakan.adapters.driver.rest.dto.UtilisateurResponse;
import org.tchakan.domain.exceptions.UnauthorizedException;
import org.tchakan.domain.model.security.Fonctionnalite;
import org.tchakan.domain.model.security.Utilisateur;
import org.tchakan.domain.ports.driven.security.UtilisateurRepository;
import org.tchakan.domain.ports.driver.GererSecuritePort;
import org.tchakan.domain.requestmodel.security.ChangerMotDePasseRequest;
import org.tchakan.domain.requestmodel.security.LoginRequest;

import java.time.Duration;
import java.time.LocalDateTime;

/**
 * Facade d'authentification (sur le modèle de l'AuthFacade de Kora) : connexion, rafraîchissement
 * des jetons, profil et mot de passe de l'utilisateur connecté. Les contrôles d'accès sont faits ici,
 * pas dans les contrôleurs.
 */
@Component
public class AuthFacade {
    private static final Logger log = LoggerFactory.getLogger(AuthFacade.class);

    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final UtilisateurRepository utilisateurRepository;
    private final GererSecuritePort gererSecurite;

    public AuthFacade(AuthenticationManager authenticationManager, JwtTokenProvider tokenProvider,
                      UtilisateurRepository utilisateurRepository, GererSecuritePort gererSecurite) {
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
        this.utilisateurRepository = utilisateurRepository;
        this.gererSecurite = gererSecurite;
    }

    public LoginResponse login(LoginRequest request, String adresseIp) {
        String login = request.login().trim();
        try {
            authenticationManager.authenticate(
                    UsernamePasswordAuthenticationToken.unauthenticated(login, request.motDePasse()));
        } catch (BadCredentialsException e) {
            log.warn("Tentative de connexion échouée pour {}", login);
            gererSecurite.enregistrerEchecConnexion(login, adresseIp, "identifiants incorrects");
            throw new UnauthorizedException("Identifiants incorrects.");
        } catch (LockedException e) {
            log.warn("Connexion refusée, compte verrouillé : {}", login);
            gererSecurite.enregistrerEchecConnexion(login, adresseIp, "compte verrouillé");
            throw new UnauthorizedException(
                    "Votre compte est verrouillé après trop d'échecs. Réessayez plus tard ou contactez un administrateur.");
        } catch (DisabledException e) {
            log.warn("Connexion refusée, compte désactivé : {}", login);
            gererSecurite.enregistrerEchecConnexion(login, adresseIp, "compte désactivé");
            throw new UnauthorizedException("Votre compte est désactivé. Contactez l'administrateur.");
        } catch (AuthenticationException e) {
            log.error("Erreur d'authentification pour {}", login, e);
            throw new UnauthorizedException("Échec de l'authentification.");
        }
        gererSecurite.enregistrerConnexionReussie(login, adresseIp);
        return emettreJetons(gererSecurite.getUtilisateurParLogin(login));
    }

    public LoginResponse refreshToken(String refreshToken) {
        JwtTokenProvider.JetonValide jeton = tokenProvider.validateRefreshToken(refreshToken)
                .orElseThrow(() -> new UnauthorizedException("Jeton de rafraîchissement invalide ou expiré"));
        Utilisateur u = utilisateurRepository.findByLogin(jeton.login())
                .filter(Utilisateur::isActif)
                .filter(x -> !x.isVerrouille(LocalDateTime.now()))
                .filter(x -> JwtTokenProvider.estEmisApresChangementMotDePasse(x, jeton.emisLe()))
                .orElseThrow(() -> new UnauthorizedException("Session expirée : reconnectez-vous"));
        return emettreJetons(u);
    }

    /** Profil de l'utilisateur connecté (accessible même si son mot de passe doit être changé). */
    @PreAuthorize("isAuthenticated()")
    public UtilisateurResponse getUtilisateurConnecte() {
        return UtilisateurResponse.from(gererSecurite.getUtilisateurParLogin(loginConnecte()));
    }

    /** Changement de son propre mot de passe ; renvoie de nouveaux jetons (les anciens sont révoqués). */
    @PreAuthorize("isAuthenticated()")
    public LoginResponse changerMotDePasse(ChangerMotDePasseRequest request, String adresseIp) {
        return emettreJetons(gererSecurite.changerMotDePasse(loginConnecte(), request, adresseIp));
    }

    /** Login de l'utilisateur authentifié dans le contexte de sécurité courant. */
    static String loginConnecte() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth instanceof AnonymousAuthenticationToken || !auth.isAuthenticated()) {
            throw new UnauthorizedException("Utilisateur non connecté");
        }
        return auth.getName();
    }

    private LoginResponse emettreJetons(Utilisateur u) {
        LocalDateTime maintenant = LocalDateTime.now();
        return new LoginResponse(
                tokenProvider.generateAccessToken(u),
                tokenProvider.generateRefreshToken(u),
                "Bearer",
                tokenProvider.accessTokenValiditySeconds(),
                u.doitChangerMotDePasse(maintenant),
                joursAvantExpiration(u, maintenant),
                u.getFonctionnaliteAccueil().map(Fonctionnalite::getPageUrl).orElse(null),
                UtilisateurResponse.from(u));
    }

    /** Jours restants avant l'expiration du mot de passe, seulement dans la période d'alerte. */
    private static Long joursAvantExpiration(Utilisateur u, LocalDateTime maintenant) {
        if (u.getDatePasswordExpire() == null || u.isMotDePasseExpire(maintenant)) {
            return null;
        }
        long jours = Duration.between(maintenant, u.getDatePasswordExpire()).toDays();
        int alerte = u.getStrategieCompte().map(s -> s.getDureeAlerteJours()).orElse(0);
        return jours <= alerte ? jours : null;
    }
}
