package org.tchakan.adapters.driver.rest;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.tchakan.adapters.driver.rest.dto.UtilisateurResponse;
import org.tchakan.domain.ports.driver.security.GestionUtilisateursPort;
import org.tchakan.domain.requestmodel.security.CreerUtilisateurRequest;
import org.tchakan.domain.requestmodel.security.ModifierUtilisateurRequest;
import org.tchakan.domain.requestmodel.security.ReinitialiserMotDePasseRequest;

import java.util.List;

@RestController
@RequestMapping("/api/v1/users")
@PreAuthorize("hasAuthority('GERER_UTILISATEURS')")
@Tag(name = "Utilisateurs")
public class UtilisateurController {
    private final GestionUtilisateursPort gestionUtilisateurs;

    public UtilisateurController(GestionUtilisateursPort gestionUtilisateurs) {
        this.gestionUtilisateurs = gestionUtilisateurs;
    }

    @GetMapping
    public List<UtilisateurResponse> list() {
        return gestionUtilisateurs.getUtilisateurs().stream().map(UtilisateurResponse::from).toList();
    }

    @GetMapping("/{id}")
    public UtilisateurResponse get(@PathVariable Long id) {
        return UtilisateurResponse.from(gestionUtilisateurs.getUtilisateur(id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UtilisateurResponse create(@Valid @RequestBody CreerUtilisateurRequest request, Authentication auth) {
        return UtilisateurResponse.from(gestionUtilisateurs.creerUtilisateur(request, auth.getName()));
    }

    @PutMapping("/{id}")
    public UtilisateurResponse update(@PathVariable Long id, @Valid @RequestBody ModifierUtilisateurRequest request,
                                      Authentication auth) {
        return UtilisateurResponse.from(gestionUtilisateurs.modifierUtilisateur(id, request, auth.getName()));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id, Authentication auth) {
        gestionUtilisateurs.supprimerUtilisateur(id, auth.getName());
    }

    @PostMapping("/{id}/unlock")
    public UtilisateurResponse unlock(@PathVariable Long id, Authentication auth) {
        return UtilisateurResponse.from(gestionUtilisateurs.deverrouiller(id, auth.getName()));
    }

    /** Fixe un mot de passe temporaire : l'utilisateur devra le changer à sa prochaine connexion. */
    @PostMapping("/{id}/reset-password")
    public UtilisateurResponse resetPassword(@PathVariable Long id,
                                             @Valid @RequestBody ReinitialiserMotDePasseRequest request,
                                             Authentication auth) {
        return UtilisateurResponse.from(
                gestionUtilisateurs.reinitialiserMotDePasse(id, request.nouveauMotDePasse(), auth.getName()));
    }
}
