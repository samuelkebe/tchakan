package org.tchakan.domain.requestmodel.security;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;

import java.util.Set;

/** Champs facultatifs : seuls les champs renseignés sont modifiés. */
public record ModifierUtilisateurRequest(
        @Email @Size(max = 100) String email,
        @Size(min = 1, max = 100) String nom,
        @Size(min = 1, max = 100) String prenom,
        @Size(max = 30) String telephone,
        Boolean actif,
        Set<String> profils) {
}
