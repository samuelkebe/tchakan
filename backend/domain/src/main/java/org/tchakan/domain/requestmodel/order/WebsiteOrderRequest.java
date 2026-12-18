package org.tchakan.domain.requestmodel.order;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;

import java.util.List;

/**
 * Commande passée depuis le site public : le client est identifié par son téléphone
 * (créé s'il n'existe pas encore). Les prix sont relus dans le catalogue.
 */
public record WebsiteOrderRequest(
        @NotBlank @Size(max = 255) String fullName,
        @NotBlank @Size(max = 50) String phone,
        @NotBlank @Size(max = 100) String city,
        @Size(max = 100) String district,
        @Size(max = 500) String address,
        @Size(max = 1000) String notes,
        @NotEmpty @Size(max = 50) @Valid List<CreateOrderRequest.Item> items) {
}
