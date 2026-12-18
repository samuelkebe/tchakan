package org.tchakan.adapters.driver.rest;

import org.tchakan.domain.model.security.*;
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
import org.tchakan.domain.ports.driver.security.GestionProfilsPort;
import org.tchakan.domain.requestmodel.security.ProfilAccesRequest;
import org.tchakan.domain.requestmodel.security.StrategieCompteRequest;

import java.util.List;

/** Profils d'accès, fonctionnalités (droits) et stratégies de compte (politique de mot de passe). */
@RestController
@RequestMapping("/api/v1")
@Tag(name = "Profils d'accès")
public class ProfilAccesController {
    private final GestionProfilsPort gestionProfils;

    public ProfilAccesController(GestionProfilsPort gestionProfils) {
        this.gestionProfils = gestionProfils;
    }

    @GetMapping("/access-profiles")
    @PreAuthorize("hasAnyAuthority('GERER_PROFILS', 'GERER_UTILISATEURS')")
    public List<ProfilAcces> list() {
        return gestionProfils.getProfils();
    }

    @GetMapping("/access-profiles/{id}")
    @PreAuthorize("hasAnyAuthority('GERER_PROFILS', 'GERER_UTILISATEURS')")
    public ProfilAcces get(@PathVariable Long id) {
        return gestionProfils.getProfil(id);
    }

    @PostMapping("/access-profiles")
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('GERER_PROFILS')")
    public ProfilAcces create(@Valid @RequestBody ProfilAccesRequest request, Authentication auth) {
        return gestionProfils.creerProfil(request, auth.getName());
    }

    @PutMapping("/access-profiles/{id}")
    @PreAuthorize("hasAuthority('GERER_PROFILS')")
    public ProfilAcces update(@PathVariable Long id, @Valid @RequestBody ProfilAccesRequest request,
                              Authentication auth) {
        return gestionProfils.modifierProfil(id, request, auth.getName());
    }

    @DeleteMapping("/access-profiles/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasAuthority('GERER_PROFILS')")
    public void delete(@PathVariable Long id, Authentication auth) {
        gestionProfils.supprimerProfil(id, auth.getName());
    }

    @GetMapping("/features")
    @PreAuthorize("hasAnyAuthority('GERER_PROFILS', 'GERER_UTILISATEURS')")
    public List<Fonctionnalite> features() {
        return gestionProfils.getFonctionnalites();
    }

    @GetMapping("/account-policies")
    @PreAuthorize("hasAuthority('GERER_PROFILS')")
    public List<StrategieCompte> policies() {
        return gestionProfils.getStrategies();
    }

    @PutMapping("/account-policies/{id}")
    @PreAuthorize("hasAuthority('GERER_PROFILS')")
    public StrategieCompte updatePolicy(@PathVariable Long id, @Valid @RequestBody StrategieCompteRequest request,
                                        Authentication auth) {
        return gestionProfils.modifierStrategie(id, request, auth.getName());
    }
}
