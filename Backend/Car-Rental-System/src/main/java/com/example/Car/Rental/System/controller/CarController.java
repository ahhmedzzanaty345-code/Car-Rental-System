package com.example.Car.Rental.System.controller;

import com.example.Car.Rental.System.model.Car;
import com.example.Car.Rental.System.service.CarService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/cars")
@CrossOrigin(origins = "http://localhost:4200")

public class CarController {

    @Autowired
    private CarService carService;



    @GetMapping("/{id}")
    public Car getById(@PathVariable Integer id) {
        return carService.getCarById(id);
    }

    @PostMapping
    public Car create(@RequestBody Car car) {
        return carService.addCar(car);
    }

    @PutMapping("/{id}")
    public Car update(@PathVariable Integer id, @RequestBody Car car) {
        return carService.updateCar(id, car);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        carService.deleteCar(id);
    }


    @GetMapping("/search")
    public Page<Car> search(@RequestParam String brand,
                            @RequestParam(defaultValue = "0") int page,
                            @RequestParam(defaultValue = "10") int size) {
        return carService.searchByBrand(brand, page, size);
    }
    @GetMapping
    public Page<Car> getAll(@RequestParam(defaultValue = "0") int page,
                            @RequestParam(defaultValue = "5") int size) {
        return carService.getAllCars(page, size);
    }
    @GetMapping("/available")
    public List<Car> getAvailable() {
        return carService.getAvailableCars();
    }
}
