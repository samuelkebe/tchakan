package org.tchakan.adapters.driven.repository.customer;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.tchakan.adapters.entities.ClientEntity;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.customer.Customer;
import org.tchakan.domain.ports.driven.customer.CustomerRepository;

import java.util.List;
import java.util.Optional;

@Repository
@Transactional
public class CustomerRepositoryAdapter implements CustomerRepository {
    private final CustomerJpaRepository customerJpa;

    public CustomerRepositoryAdapter(CustomerJpaRepository customerJpa) {
        this.customerJpa = customerJpa;
    }

    @Override
    public Customer save(Customer customer) {
        return customerJpa.saveAndFlush(ClientEntity.toEntity(customer)).toDomain();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Customer> findById(Long id) {
        return customerJpa.findById(id).map(ClientEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Customer> findByPhone(String phone) {
        return customerJpa.findByPhone(phone).map(ClientEntity::toDomain);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Customer> findAll() {
        return customerJpa.findAll(Sort.by("name")).stream().map(ClientEntity::toDomain).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Customer> searchByName(String name) {
        return customerJpa.searchByName(name).stream().map(ClientEntity::toDomain).toList();
    }

    @Override
    public void deleteById(Long id) {
        customerJpa.deleteById(id);
        customerJpa.flush();
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByPhone(String phone) {
        return customerJpa.existsByPhone(phone);
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existsByEmail(String email) {
        return customerJpa.existsByEmailIgnoreCase(email);
    }
}
