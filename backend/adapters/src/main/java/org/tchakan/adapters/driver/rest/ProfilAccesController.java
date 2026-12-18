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
import org.tchakan.domain.model.security.Fonctionnalite;
import org.tchakan.domain.model.security.ProfilAcces;
import org.tchakan.domain.model.security.StrategieCompte;
import org.tchakan.domain.requestmodel.security.ProfilAccesRequest;
import org.tchakan.domain.requestmodel.security.StrategieCompteRequest;

import java.util.List;

/**
 * Profils d'accès, fonctionnalités (droits) et stratégies de compte (politique de mot de passe).
 * Droits vérifiés dans GestionSecuriteFacade.
 */
@RestController
@RequestMapping("/api/v1")
@Tag(name = "Profils d'accès")
public class ProfilAccesController {
    private final GestionSecuriteFacade gestionSecurite;

    public ProfilAccesController(GestionSecuriteFacade gestionSecurite) {
        this.gestionSecurite = gestionSecurite;
    }

    @GetMapping("/access-profiles")
    public List<ProfilAcces> list() {
        return gestionSecurite.getProfils();
    }

    @GetMapping("/access-profiles/{id}")
    public ProfilAcces get(@PathVariable Long id) {
        return gestionSecurite.getProfil(id);
    }

    @PostMapping("/access-profiles")
    @ResponseStatus(HttpStatus.CREATED)
    public ProfilAcces create(@Valid @RequestBody ProfilAccesRequest request) {
        return gestionSecurite.creerProfil(request);
    }

    @PutMapping("/access-profiles/{id}")
    public ProfilAcces update(@PathVariable Long id, @Valid @RequestBody ProfilAccesRequest request) {
        return gestionSecurite.modifierProfil(id, request);
    }

    @DeleteMapping("/access-profiles/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        gestionSecurite.supprimerProfil(id);
    }

    @GetMapping("/features")
    public List<Fonctionnalite> features() {
        return gestionSecurite.getFonctionnalites();
    }

    @GetMapping("/account-policies")
    public List<StrategieCompte> policies() {
        return gestionSecurite.getStrategies();
    }

    @PutMapping("/account-policies/{id}")
    public StrategieCompte updatePolicy(@PathVariable Long id, @Valid @RequestBody StrategieCompteRequest request) {
        return gestionSecurite.modifierStrategie(id, request);
    }
}
