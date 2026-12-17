package com.example.Car.Rental.System.controller;

import com.example.Car.Rental.System.model.Rental;
import com.example.Car.Rental.System.service.RentalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rentals")
@CrossOrigin(origins = "http://localhost:4200")
public class RentalController {
    @Autowired
    private RentalService rentalService;

    @GetMapping
    public List<Rental> getAll() {
        return rentalService.getAllRentals();
    }

    @PostMapping
    public Rental rent(@RequestParam Integer carId,
                       @RequestParam Integer customerId,
                       @RequestParam int days) {
        return rentalService.rentCar(carId, customerId, days);
    }

    @PutMapping("/{id}/return")
    public Rental returnCar(@PathVariable Integer id) {
        return rentalService.returnCar(id);
    }
}
