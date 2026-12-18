package org.tchakan.domain.requestmodel.catalog;

import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** Champs facultatifs : seuls les champs renseignés sont modifiés. */
public record UpdateCategoryRequest(
        @Size(max = 255) String name,
        @Size(max = 100) @Pattern(regexp = "^[a-z0-9]+(-[a-z0-9]+)*$") String slug,
        String description,
        Boolean active) {
}
