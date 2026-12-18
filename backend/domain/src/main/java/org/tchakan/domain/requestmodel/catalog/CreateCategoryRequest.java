package org.tchakan.domain.requestmodel.catalog;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** Sans slug, il est déduit du nom. */
public record CreateCategoryRequest(
        @NotBlank @Size(max = 255) String name,
        @Size(max = 100) @Pattern(regexp = "^[a-z0-9]+(-[a-z0-9]+)*$") String slug,
        String description,
        Boolean active) {
}
