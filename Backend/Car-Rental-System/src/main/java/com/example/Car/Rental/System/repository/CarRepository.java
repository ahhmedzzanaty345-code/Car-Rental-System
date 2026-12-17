package com.example.Car.Rental.System.repository;

import com.example.Car.Rental.System.model.Car;
import org.springframework.data.domain.Page;
import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.data.domain.Pageable;

public interface CarRepository extends JpaRepository<Car, Integer> {
    Page<Car> findByAvailableTrue(Pageable pageable);


    Page<Car> findByBrandContainingIgnoreCase(String brand, Pageable pageable);
}