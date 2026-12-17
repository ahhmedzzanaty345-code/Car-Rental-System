
package com.example.Car.Rental.System.service;

import com.example.Car.Rental.System.model.Customer;
import com.example.Car.Rental.System.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    public List<Customer> getAllCustomers() {
        return customerRepository.findAll()
                .stream()
                .filter(Customer::isActive)
                .collect(Collectors.toList());
    }

    public Customer getCustomerById(Integer id) {
        return customerRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Customer not found with id: " + id));
    }

    public Customer addCustomer(Customer customer) {
        customer.setActive(true);
        return customerRepository.save(customer);
    }

    public void deleteCustomer(Integer id) {
        Customer customer = getCustomerById(id);

        customer.setActive(false);

        customerRepository.save(customer);
    }
}
