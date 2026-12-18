package org.tchakan.adapters.driver.rest;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.tchakan.adapters.config.security.AuthenticationService;
import org.tchakan.adapters.driver.rest.dto.LoginResponse;
import org.tchakan.adapters.driver.rest.dto.UtilisateurResponse;
import org.tchakan.domain.ports.driver.security.GestionUtilisateursPort;
import org.tchakan.domain.requestmodel.security.ChangerMotDePasseRequest;
import org.tchakan.domain.requestmodel.security.LoginRequest;
import org.tchakan.domain.requestmodel.security.RefreshTokenRequest;

@RestController
@RequestMapping("/api/v1/auth")
@Tag(name = "Authentification")
public class AuthController {
    private final AuthenticationService authenticationService;
    private final GestionUtilisateursPort gestionUtilisateurs;

    public AuthController(AuthenticationService authenticationService, GestionUtilisateursPort gestionUtilisateurs) {
        this.authenticationService = authenticationService;
        this.gestionUtilisateurs = gestionUtilisateurs;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request, HttpServletRequest http) {
        return authenticationService.login(request, http.getRemoteAddr());
    }

    @PostMapping("/refresh")
    public LoginResponse refresh(@Valid @RequestBody RefreshTokenRequest request) {
        return authenticationService.refreshToken(request.refreshToken());
    }

    /** Profil de l'utilisateur connecté (accessible même si son mot de passe doit être changé). */
    @GetMapping("/me")
    public UtilisateurResponse me(Authentication authentication) {
        return UtilisateurResponse.from(gestionUtilisateurs.getUtilisateurParLogin(authentication.getName()));
    }

    /** Changement de son propre mot de passe ; renvoie de nouveaux jetons (les anciens sont révoqués). */
    @PostMapping("/change-password")
    public LoginResponse changePassword(@Valid @RequestBody ChangerMotDePasseRequest request,
                                        Authentication authentication, HttpServletRequest http) {
        return authenticationService.changerMotDePasse(authentication.getName(), request, http.getRemoteAddr());
    }
}
