package org.tchakan.domain.requestmodel.catalog;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

/** Champs facultatifs : seuls les champs renseignés sont modifiés (variantes : API dédiée). */
public record UpdateProductRequest(
        @Size(max = 255) String name,
        @Size(max = 255) @Pattern(regexp = "^[a-z0-9]+(-[a-z0-9]+)*$") String slug,
        String description,
        @DecimalMin("0") BigDecimal price,
        Long categoryId,
        @Size(max = 100) String reference,
        Boolean available) {
}
