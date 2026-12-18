package org.tchakan.domain.ports.driven.customer;

import org.tchakan.domain.model.customer.Customer;

import java.util.List;
import java.util.Optional;

public interface CustomerRepository {
    Customer save(Customer customer);

    Optional<Customer> findById(Long id);

    Optional<Customer> findByPhone(String phone);

    List<Customer> findAll();

    List<Customer> searchByName(String name);

    void deleteById(Long id);

    boolean existsByPhone(String phone);

    boolean existsByEmail(String email);
}
