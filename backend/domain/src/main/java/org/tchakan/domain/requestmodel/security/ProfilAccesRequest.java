package org.tchakan.domain.requestmodel.security;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.Set;

public record ProfilAccesRequest(
        @NotBlank @Size(max = 50)
        @Pattern(regexp = "^[A-Z0-9_]+$", message = "Majuscules, chiffres et souligné uniquement (ex. VENDEUR)")
        String code,
        @NotBlank @Size(max = 150) String libelle,
        @Size(max = 500) String description,
        Boolean actif,
        @NotEmpty Set<String> fonctionnalites,
        String fonctionnaliteAccueil,
        Long strategieCompteId) {
}
