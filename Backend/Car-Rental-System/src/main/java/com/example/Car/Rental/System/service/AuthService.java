
package com.example.Car.Rental.System.service;

import com.example.Car.Rental.System.dto.AuthResponse;
import com.example.Car.Rental.System.dto.LoginRequest;
import com.example.Car.Rental.System.dto.RegisterRequest;
import com.example.Car.Rental.System.model.Customer;
import com.example.Car.Rental.System.model.User;
import com.example.Car.Rental.System.repository.CustomerRepository;
import com.example.Car.Rental.System.repository.UserRepository;
import com.example.Car.Rental.System.Security.JwtService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtService jwtService;


    // Register Customer
    public String register(RegisterRequest request) {

        if (userRepository.existsByUsername(request.getUsername())) {
            return "Username already exists";
        }

        Customer customer = new Customer();
        customer.setName(request.getName());
        customer.setPhone(request.getPhone());

        customerRepository.save(customer);

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("CUSTOMER");
        user.setCustomer(customer);

        userRepository.save(user);

        return "Customer registered successfully";
    }


    // Login Admin or Customer
    public AuthResponse login(LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        String token = jwtService.generateToken(user.getUsername());

        return new AuthResponse(
                token,
                user.getUsername(),
                user.getRole()
        );
    }
}
