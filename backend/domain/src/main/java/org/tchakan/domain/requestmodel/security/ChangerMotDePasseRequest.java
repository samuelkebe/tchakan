package org.tchakan.domain.requestmodel.security;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ChangerMotDePasseRequest(
        @NotBlank @Size(max = 100) String ancienMotDePasse,
        @NotBlank @Size(max = 100) String nouveauMotDePasse,
        @NotBlank @Size(max = 100) String confirmation) {
}
