package org.tchakan.domain.requestmodel.security;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.Set;

/** Le mot de passe saisi est temporaire : l'utilisateur devra le changer à sa première connexion. */
public record CreerUtilisateurRequest(
        @NotBlank @Size(min = 3, max = 50)
        @Pattern(regexp = "^[a-zA-Z0-9._-]+$", message = "Lettres, chiffres, point, tiret et souligné uniquement")
        String login,
        @NotBlank @Size(max = 100) String motDePasse,
        @NotBlank @Email @Size(max = 100) String email,
        @NotBlank @Size(max = 100) String nom,
        @NotBlank @Size(max = 100) String prenom,
        @Size(max = 30) String telephone,
        @NotEmpty Set<String> profils) {
}
