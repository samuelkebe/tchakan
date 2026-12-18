package org.tchakan.domain.requestmodel.catalog;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

/**
 * Variante (couleur × taille). À la création, initialStock alimente le stock (0 par défaut) ;
 * en modification, il est ignoré : le stock se gère par les mouvements.
 */
public record VariantRequest(
        @Size(max = 50) String size,
        @Size(max = 50) String color,
        @Size(max = 100) String reference,
        @DecimalMin("0") BigDecimal priceOverride,
        Boolean available,
        @PositiveOrZero Integer initialStock,
        @PositiveOrZero Integer lowStockThreshold) {
}
