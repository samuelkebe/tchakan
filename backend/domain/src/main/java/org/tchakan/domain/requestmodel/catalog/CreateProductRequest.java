package org.tchakan.domain.requestmodel.catalog;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.util.List;

/**
 * Sans slug, il est déduit du nom. Sans variante, une variante unique (taille et couleur
 * uniques) est créée pour porter le stock. Les photos s'ajoutent ensuite par l'API média.
 */
public record CreateProductRequest(
        @NotBlank @Size(max = 255) String name,
        @Size(max = 255) @Pattern(regexp = "^[a-z0-9]+(-[a-z0-9]+)*$") String slug,
        String description,
        @NotNull @DecimalMin("0") BigDecimal price,
        Long categoryId,
        @Size(max = 100) String reference,
        Boolean available,
        @Valid List<VariantRequest> variants) {
}
