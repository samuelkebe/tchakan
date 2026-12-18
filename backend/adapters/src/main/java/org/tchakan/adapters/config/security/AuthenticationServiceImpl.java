package org.tchakan.adapters.config.security;

import org.tchakan.domain.model.security.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.LockedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.tchakan.adapters.driver.rest.dto.LoginResponse;
import org.tchakan.adapters.driver.rest.dto.UtilisateurResponse;
import org.tchakan.domain.exceptions.UnauthorizedException;
import org.tchakan.domain.ports.driven.security.UtilisateurRepository;
import org.tchakan.domain.ports.driver.security.GestionUtilisateursPort;
import org.tchakan.domain.ports.driver.security.SuiviConnexionPort;
import org.tchakan.domain.requestmodel.security.ChangerMotDePasseRequest;
import org.tchakan.domain.requestmodel.security.LoginRequest;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class AuthenticationServiceImpl implements AuthenticationService {
    private static final Logger logger = LoggerFactory.getLogger(AuthenticationServiceImpl.class);

    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final UtilisateurRepository utilisateurRepository;
    private final GestionUtilisateursPort gestionUtilisateurs;
    private final SuiviConnexionPort suiviConnexion;

    public AuthenticationServiceImpl(AuthenticationManager authenticationManager, JwtTokenProvider tokenProvider,
                                     UtilisateurRepository utilisateurRepository,
                                     GestionUtilisateursPort gestionUtilisateurs,
                                     SuiviConnexionPort suiviConnexion) {
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
        this.utilisateurRepository = utilisateurRepository;
        this.gestionUtilisateurs = gestionUtilisateurs;
        this.suiviConnexion = suiviConnexion;
    }

    @Override
    public LoginResponse login(LoginRequest request, String adresseIp) {
        String login = request.login().trim();
        try {
            authenticationManager.authenticate(
                    UsernamePasswordAuthenticationToken.unauthenticated(login, request.motDePasse()));
        } catch (BadCredentialsException e) {
            logger.warn("Tentative de connexion échouée pour {}", login);
            suiviConnexion.enregistrerEchecConnexion(login, adresseIp, "identifiants incorrects");
            throw new UnauthorizedException("Identifiants incorrects.");
        } catch (LockedException e) {
            logger.warn("Connexion refusée, compte verrouillé : {}", login);
            suiviConnexion.enregistrerEchecConnexion(login, adresseIp, "compte verrouillé");
            throw new UnauthorizedException(
                    "Votre compte est verrouillé après trop d'échecs. Réessayez plus tard ou contactez un administrateur.");
        } catch (DisabledException e) {
            logger.warn("Connexion refusée, compte désactivé : {}", login);
            suiviConnexion.enregistrerEchecConnexion(login, adresseIp, "compte désactivé");
            throw new UnauthorizedException("Votre compte est désactivé. Contactez l'administrateur.");
        } catch (AuthenticationException e) {
            logger.error("Erreur d'authentification pour {}", login, e);
            throw new UnauthorizedException("Échec de l'authentification.");
        }
        suiviConnexion.enregistrerConnexionReussie(login, adresseIp);
        return emettreJetons(gestionUtilisateurs.getUtilisateurParLogin(login));
    }

    @Override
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

    @Override
    public LoginResponse changerMotDePasse(String login, ChangerMotDePasseRequest request, String adresseIp) {
        return emettreJetons(gestionUtilisateurs.changerMotDePasse(login, request, adresseIp));
    }

    @Override
    public boolean isAuthenticated() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return auth != null && !(auth instanceof AnonymousAuthenticationToken) && auth.isAuthenticated();
    }

    @Override
    public Optional<ApplicationUtilisateur> getPrincipal() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return auth != null && auth.getPrincipal() instanceof ApplicationUtilisateur user
                ? Optional.of(user) : Optional.empty();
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
