package org.tchakan.domain.requestmodel.inventory;

import jakarta.validation.constraints.PositiveOrZero;

public record StockSettingsRequest(@PositiveOrZero Integer lowStockThreshold, @PositiveOrZero Integer reorderQuantity) {
}
