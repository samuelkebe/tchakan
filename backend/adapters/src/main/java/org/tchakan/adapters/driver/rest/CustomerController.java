package org.tchakan.adapters.driver.rest;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.tchakan.domain.model.customer.Customer;
import org.tchakan.domain.ports.driver.customer.CustomerPort;
import org.tchakan.domain.requestmodel.customer.CreateCustomerRequest;
import org.tchakan.domain.requestmodel.customer.UpdateCustomerRequest;

import java.util.List;

@RestController
@RequestMapping("/api/v1/customers")
public class CustomerController {
    private final CustomerPort customerPort;

    public CustomerController(CustomerPort customerPort) {
        this.customerPort = customerPort;
    }

    /** Tous les clients, ou ceux dont le nom contient « search ». */
    @GetMapping
    @PreAuthorize("hasAuthority('CONSULTER_CLIENTS')")
    public List<Customer> list(@RequestParam(required = false) String search) {
        return search != null && !search.isBlank()
                ? customerPort.searchCustomersByName(search)
                : customerPort.getAllCustomers();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('CONSULTER_CLIENTS')")
    public Customer get(@PathVariable Long id) {
        return customerPort.getCustomerById(id);
    }

    @GetMapping("/by-phone/{phone}")
    @PreAuthorize("hasAuthority('CONSULTER_CLIENTS')")
    public Customer getByPhone(@PathVariable String phone) {
        return customerPort.getCustomerByPhone(phone);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('GERER_CLIENTS')")
    public Customer create(@Valid @RequestBody CreateCustomerRequest request) {
        return customerPort.createCustomer(request);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('GERER_CLIENTS')")
    public Customer update(@PathVariable Long id, @Valid @RequestBody UpdateCustomerRequest request) {
        return customerPort.updateCustomer(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasAuthority('SUPPRIMER_CLIENTS')")
    public void delete(@PathVariable Long id) {
        customerPort.deleteCustomer(id);
    }
}
