package com.example.Car.Rental.System.repository;

import com.example.Car.Rental.System.model.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<Customer,Integer> {
}
