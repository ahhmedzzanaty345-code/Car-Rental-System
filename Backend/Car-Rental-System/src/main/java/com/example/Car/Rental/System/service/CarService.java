package com.example.Car.Rental.System.service;

import com.example.Car.Rental.System.model.Car;
import com.example.Car.Rental.System.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Pageable;
import com.example.Car.Rental.System.repository.RentalRepository;


import java.util.List;

@Service
public class CarService {

    @Autowired
    private CarRepository carRepository;
    @Autowired
    private RentalRepository rentalRepository;



    public Car getCarById(Integer id) {
        return carRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Car not found with id: " + id));
    }

    public Car addCar(Car car) {
        return carRepository.save(car);
    }

    public Car updateCar(Integer id, Car car) {
        Car existing = getCarById(id);
        existing.setBrand(car.getBrand());
        existing.setModel(car.getModel());
        existing.setPricePerDay(car.getPricePerDay());
        existing.setAvailable(car.isAvailable());
        return carRepository.save(existing);
    }

    public void deleteCar(Integer id) {

        Car car = getCarById(id);

        if (rentalRepository.existsByCar_Id(id)) {
            throw new RuntimeException(
                    "Cannot delete this car because it has rental records."
            );
        }

        carRepository.delete(car);
    }

    public Page<Car> searchByBrand(String brand, int page, int size) {
        return carRepository.findByBrandContainingIgnoreCase(brand, (Pageable) PageRequest.of(page, size));
    }
    public Page<Car> getAllCars(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return carRepository.findAll(pageable);
    }
    public List<Car> getAvailableCars() {
        return carRepository.findAll().stream()
                .filter(Car::isAvailable)
                .toList();
    }
}