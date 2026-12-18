package org.tchakan.adapters.driver.rest;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.tchakan.adapters.driver.facades.AuthFacade;
import org.tchakan.adapters.driver.rest.dto.LoginResponse;
import org.tchakan.adapters.driver.rest.dto.UtilisateurResponse;
import org.tchakan.domain.requestmodel.security.ChangerMotDePasseRequest;
import org.tchakan.domain.requestmodel.security.LoginRequest;
import org.tchakan.domain.requestmodel.security.RefreshTokenRequest;

@RestController
@RequestMapping("/api/v1/auth")
@Tag(name = "Authentification")
public class AuthController {
    private final AuthFacade authFacade;

    public AuthController(AuthFacade authFacade) {
        this.authFacade = authFacade;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request, HttpServletRequest http) {
        return authFacade.login(request, http.getRemoteAddr());
    }

    @PostMapping("/refresh")
    public LoginResponse refresh(@Valid @RequestBody RefreshTokenRequest request) {
        return authFacade.refreshToken(request.refreshToken());
    }

    /** Profil de l'utilisateur connecté (accessible même si son mot de passe doit être changé). */
    @GetMapping("/me")
    public UtilisateurResponse me() {
        return authFacade.getUtilisateurConnecte();
    }

    /** Changement de son propre mot de passe ; renvoie de nouveaux jetons (les anciens sont révoqués). */
    @PostMapping("/change-password")
    public LoginResponse changePassword(@Valid @RequestBody ChangerMotDePasseRequest request, HttpServletRequest http) {
        return authFacade.changerMotDePasse(request, http.getRemoteAddr());
    }
}
