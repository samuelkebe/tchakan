package org.tchakan.domain.requestmodel.order;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.util.List;

/** Les prix ne sont pas transmis : ils sont relus dans le catalogue au moment de la commande. */
public record CreateOrderRequest(
        @NotNull Long customerId,
        @NotEmpty @Valid List<Item> items,
        String customerNotes) {

    public record Item(@NotNull Long variantId, @NotNull @Positive Integer quantity) {
    }
}
