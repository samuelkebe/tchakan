package org.tchakan.domain.requestmodel.customer;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;

/** Champs facultatifs : seuls les champs renseignés sont modifiés. */
public record UpdateCustomerRequest(
        @Size(max = 255) String name,
        @Size(max = 50) String phone,
        @Email @Size(max = 100) String email,
        String address,
        @Size(max = 100) String district,
        @Size(max = 100) String city,
        @Size(max = 100) String country) {
}
