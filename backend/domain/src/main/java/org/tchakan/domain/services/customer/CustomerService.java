package org.tchakan.domain.services.customer;

import org.tchakan.domain.ddd.DomainService;
import org.tchakan.domain.exceptions.BadRequestException;
import org.tchakan.domain.exceptions.EntityNotFoundException;
import org.tchakan.domain.model.customer.Customer;
import org.tchakan.domain.ports.driven.customer.CustomerRepository;
import org.tchakan.domain.ports.driven.order.OrderRepository;
import org.tchakan.domain.ports.driver.customer.CustomerPort;
import org.tchakan.domain.requestmodel.customer.CreateCustomerRequest;
import org.tchakan.domain.requestmodel.customer.UpdateCustomerRequest;

import java.util.List;

@DomainService
public class CustomerService implements CustomerPort {
    private final CustomerRepository customerRepository;
    private final OrderRepository orderRepository;

    public CustomerService(CustomerRepository customerRepository, OrderRepository orderRepository) {
        this.customerRepository = customerRepository;
        this.orderRepository = orderRepository;
    }

    @Override
    public Customer createCustomer(CreateCustomerRequest request) {
        String phone = normalizePhone(request.phone());
        if (customerRepository.existsByPhone(phone)) {
            throw new BadRequestException("Un client existe déjà avec ce numéro de téléphone");
        }
        if (request.email() != null && customerRepository.existsByEmail(request.email())) {
            throw new BadRequestException("Un client existe déjà avec cet e-mail");
        }
        Customer customer = new Customer();
        customer.setName(request.name().trim());
        customer.setPhone(phone);
        customer.setEmail(request.email());
        customer.setAddress(request.address());
        customer.setDistrict(request.district());
        customer.setCity(request.city());
        customer.setCountry(request.country());
        return customerRepository.save(customer);
    }

    @Override
    public Customer updateCustomer(Long id, UpdateCustomerRequest request) {
        Customer customer = getCustomerById(id);
        if (request.phone() != null) {
            String phone = normalizePhone(request.phone());
            if (!phone.equals(customer.getPhone()) && customerRepository.existsByPhone(phone)) {
                throw new BadRequestException("Un client existe déjà avec ce numéro de téléphone");
            }
            customer.setPhone(phone);
        }
        if (request.email() != null && !request.email().equalsIgnoreCase(customer.getEmail())) {
            if (customerRepository.existsByEmail(request.email())) {
                throw new BadRequestException("Un client existe déjà avec cet e-mail");
            }
            customer.setEmail(request.email());
        }
        if (request.name() != null) {
            customer.setName(request.name().trim());
        }
        if (request.address() != null) {
            customer.setAddress(request.address());
        }
        if (request.district() != null) {
            customer.setDistrict(request.district());
        }
        if (request.city() != null) {
            customer.setCity(request.city());
        }
        if (request.country() != null) {
            customer.setCountry(request.country());
        }
        return customerRepository.save(customer);
    }

    @Override
    public void deleteCustomer(Long id) {
        getCustomerById(id);
        if (orderRepository.existsByCustomerId(id)) {
            throw new BadRequestException("Ce client a des commandes : il ne peut pas être supprimé");
        }
        customerRepository.deleteById(id);
    }

    @Override
    public Customer getCustomerById(Long id) {
        return customerRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Client", id));
    }

    @Override
    public Customer getCustomerByPhone(String phone) {
        return customerRepository.findByPhone(normalizePhone(phone))
                .orElseThrow(() -> new EntityNotFoundException("Client", phone));
    }

    @Override
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    @Override
    public List<Customer> searchCustomersByName(String name) {
        return customerRepository.searchByName(name == null ? "" : name.trim());
    }

    /** Retire espaces, points et tirets : « 07 87 44 92 52 » et « 07.87.44.92.52 » désignent le même client. */
    static String normalizePhone(String phone) {
        return phone == null ? null : phone.replaceAll("[\\s.\\-()]", "");
    }
}
