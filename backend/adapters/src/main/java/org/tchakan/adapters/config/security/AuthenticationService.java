package org.tchakan.adapters.config.security;

import org.tchakan.adapters.driver.rest.dto.LoginResponse;
import org.tchakan.domain.requestmodel.security.ChangerMotDePasseRequest;
import org.tchakan.domain.requestmodel.security.LoginRequest;

import java.util.Optional;

public interface AuthenticationService {

    LoginResponse login(LoginRequest request, String adresseIp);

    LoginResponse refreshToken(String refreshToken);

    /** Change le mot de passe de l'utilisateur connecté et renvoie de nouveaux jetons. */
    LoginResponse changerMotDePasse(String login, ChangerMotDePasseRequest request, String adresseIp);

    boolean isAuthenticated();

    Optional<ApplicationUtilisateur> getPrincipal();
}
