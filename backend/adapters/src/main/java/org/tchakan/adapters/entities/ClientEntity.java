package org.tchakan.adapters.entities;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;
import org.tchakan.adapters.entities.shared.AuditedEntity;
import org.tchakan.domain.model.customer.Customer;

@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@Entity
@Table(name = "clients")
public class ClientEntity extends AuditedEntity {
    @Column(name = "nom", nullable = false)
    private String name;

    @Column(name = "telephone", nullable = false, unique = true, length = 50)
    private String phone;

    @Column(name = "email", unique = true, length = 100)
    private String email;

    @Column(name = "adresse", columnDefinition = "TEXT")
    private String address;

    @Column(name = "quartier", length = 100)
    private String district;

    @Column(name = "ville", length = 100)
    private String city;

    @Column(name = "pays", length = 100)
    private String country;

    public static ClientEntity toEntity(Customer customer) {
        return ClientEntity.builder()
                .id(customer.getId())
                .createdAt(customer.getCreatedAt())
                .updatedAt(customer.getUpdatedAt())
                .name(customer.getName())
                .phone(customer.getPhone())
                .email(customer.getEmail())
                .address(customer.getAddress())
                .district(customer.getDistrict())
                .city(customer.getCity())
                .country(customer.getCountry())
                .build();
    }

    public Customer toDomain() {
        Customer customer = new Customer();
        customer.setId(getId());
        customer.setCreatedAt(getCreatedAt());
        customer.setUpdatedAt(getUpdatedAt());
        customer.setName(name);
        customer.setPhone(phone);
        customer.setEmail(email);
        customer.setAddress(address);
        customer.setDistrict(district);
        customer.setCity(city);
        customer.setCountry(country);
        return customer;
    }
}
