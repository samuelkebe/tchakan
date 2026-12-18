package org.tchakan.domain.requestmodel.security;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ReinitialiserMotDePasseRequest(@NotBlank @Size(max = 100) String nouveauMotDePasse) {
}
