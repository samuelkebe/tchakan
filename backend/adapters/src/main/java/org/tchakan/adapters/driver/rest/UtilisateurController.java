package org.tchakan.adapters.driver.rest;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.tchakan.adapters.driver.facades.GestionSecuriteFacade;
import org.tchakan.adapters.driver.rest.dto.UtilisateurResponse;
import org.tchakan.domain.requestmodel.security.CreerUtilisateurRequest;
import org.tchakan.domain.requestmodel.security.ModifierUtilisateurRequest;
import org.tchakan.domain.requestmodel.security.ReinitialiserMotDePasseRequest;

import java.util.List;

/** Droits vérifiés dans GestionSecuriteFacade (GERER_UTILISATEURS). */
@RestController
@RequestMapping("/api/v1/users")
@Tag(name = "Utilisateurs")
public class UtilisateurController {
    private final GestionSecuriteFacade gestionSecurite;

    public UtilisateurController(GestionSecuriteFacade gestionSecurite) {
        this.gestionSecurite = gestionSecurite;
    }

    @GetMapping
    public List<UtilisateurResponse> list() {
        return gestionSecurite.getUtilisateurs();
    }

    @GetMapping("/{id}")
    public UtilisateurResponse get(@PathVariable Long id) {
        return gestionSecurite.getUtilisateur(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UtilisateurResponse create(@Valid @RequestBody CreerUtilisateurRequest request) {
        return gestionSecurite.creerUtilisateur(request);
    }

    @PutMapping("/{id}")
    public UtilisateurResponse update(@PathVariable Long id, @Valid @RequestBody ModifierUtilisateurRequest request) {
        return gestionSecurite.modifierUtilisateur(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        gestionSecurite.supprimerUtilisateur(id);
    }

    @PostMapping("/{id}/unlock")
    public UtilisateurResponse unlock(@PathVariable Long id) {
        return gestionSecurite.deverrouiller(id);
    }

    /** Fixe un mot de passe temporaire : l'utilisateur devra le changer à sa prochaine connexion. */
    @PostMapping("/{id}/reset-password")
    public UtilisateurResponse resetPassword(@PathVariable Long id,
                                             @Valid @RequestBody ReinitialiserMotDePasseRequest request) {
        return gestionSecurite.reinitialiserMotDePasse(id, request.nouveauMotDePasse());
    }
}
