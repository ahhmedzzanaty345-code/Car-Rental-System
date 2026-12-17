package com.example.Car.Rental.System.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Rental {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    private Car car;

    @ManyToOne
    private Customer customer;

    private int days;
    private double totalPrice;
    private boolean returned = false;
}
