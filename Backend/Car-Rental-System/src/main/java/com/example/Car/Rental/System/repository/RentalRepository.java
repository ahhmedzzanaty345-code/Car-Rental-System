package com.example.Car.Rental.System.repository;

import com.example.Car.Rental.System.model.Rental;
import org.springframework.data.repository.CrudRepository;

public interface RentalRepository extends CrudRepository<Rental,Integer>
{
    boolean existsByCar_Id(Integer carId);
}
