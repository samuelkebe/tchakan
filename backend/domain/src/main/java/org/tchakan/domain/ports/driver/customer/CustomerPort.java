package org.tchakan.domain.ports.driver.customer;

import org.tchakan.domain.model.customer.Customer;
import org.tchakan.domain.requestmodel.customer.CreateCustomerRequest;
import org.tchakan.domain.requestmodel.customer.UpdateCustomerRequest;

import java.util.List;

public interface CustomerPort {
    Customer createCustomer(CreateCustomerRequest request);

    Customer updateCustomer(Long id, UpdateCustomerRequest request);

    /** Refusé si le client a des commandes. */
    void deleteCustomer(Long id);

    Customer getCustomerById(Long id);

    Customer getCustomerByPhone(String phone);

    List<Customer> getAllCustomers();

    List<Customer> searchCustomersByName(String name);
}
