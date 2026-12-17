package com.example.Car.Rental.System.service;

import com.example.Car.Rental.System.model.Car;
import com.example.Car.Rental.System.model.Customer;
import com.example.Car.Rental.System.model.Rental;
import com.example.Car.Rental.System.repository.RentalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RentalService {

    @Autowired
    private RentalRepository rentalRepository;

    @Autowired
    private CarService carService;

    @Autowired
    private CustomerService customerService;

    public List<Rental> getAllRentals() {
        return (List<Rental>) rentalRepository.findAll();
    }

    public Rental rentCar(Integer carId, Integer customerId, int days) {
        Car car = carService.getCarById(carId);
        Customer customer = customerService.getCustomerById(customerId);

        if (!car.isAvailable()) {
            throw new RuntimeException("Car is not available");
        }

        Rental rental = new Rental();
        rental.setCar(car);
        rental.setCustomer(customer);
        rental.setDays(days);
        rental.setTotalPrice(days * car.getPricePerDay());

        car.setAvailable(false);
        carService.updateCar(carId, car);

        return rentalRepository.save(rental);
    }

    public Rental returnCar(Integer rentalId) {
        Rental rental = rentalRepository.findById(rentalId)
                .orElseThrow(() -> new RuntimeException("Rental not found"));

        rental.setReturned(true);

        Car car = rental.getCar();
        car.setAvailable(true);
        carService.updateCar(car.getId(), car);

        return rentalRepository.save(rental);
    }
}
