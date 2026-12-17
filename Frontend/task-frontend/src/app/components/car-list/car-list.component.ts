
import { Component, OnInit } from '@angular/core';
import { Car } from '../../models/car';
import { Customer } from '../../models/customer';
import { CarService } from '../../services/car.service';
import { CustomerService } from '../../services/customer.service';
import { RentalService } from '../../services/rental.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-car-list',
  templateUrl: './car-list.component.html',
  styleUrls: ['./car-list.component.css']
})
export class CarListComponent implements OnInit {

  cars: Car[] = [];
  page = 0;
  size = 5;
  totalPages = 0;

  selectedCar: Car | null = null;
  showRentModal = false;
  bookingLoading = false;

  customerName = '';
  customerPhone = '';
  rentalDays = 1;

  newCar: Car = {
    brand: '',
    model: '',
    pricePerDay: 0,
    available: true,
    imageUrl: ''
  };

  constructor(
    private carService: CarService,
    private customerService: CustomerService,
    private rentalService: RentalService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCars();
  }

  loadCars(): void {
    this.carService.getCars(this.page, this.size).subscribe({
      next: (res) => {
        this.cars = res.content;
        this.totalPages = res.totalPages;
      },
      error: (err) => console.error('Error loading cars', err)
    });
  }

  addCar(): void {
    this.carService.addCar(this.newCar).subscribe(() => {
      this.newCar = {
        brand: '',
        model: '',
        pricePerDay: 0,
        available: true,
        imageUrl: ''
      };

      this.loadCars();
    });
  }

  deleteCar(id: number): void {
    if (confirm('Delete this car?')) {
      this.carService.deleteCar(id).subscribe(() => this.loadCars());
    }
  }

  openRentModal(car: Car): void {
    if (!car.available) return;

    this.selectedCar = car;
    this.customerName = '';
    this.customerPhone = '';
    this.rentalDays = 1;
    this.showRentModal = true;
  }

  closeRentModal(): void {
    if (this.bookingLoading) return;

    this.showRentModal = false;
    this.selectedCar = null;
  }

  get estimatedTotal(): number {
    return this.selectedCar
      ? this.selectedCar.pricePerDay * this.rentalDays
      : 0;
  }

  confirmRental(): void {
    if (!this.selectedCar || !this.selectedCar.id) return;

    if (
      !this.customerName.trim() ||
      !this.customerPhone.trim() ||
      !Number.isInteger(this.rentalDays) ||
      this.rentalDays < 1
    ) {
      alert('Please enter your name, phone number and valid rental days.');
      return;
    }

    this.bookingLoading = true;

    this.customerService.getCustomers().subscribe({
      next: (customers) => {
        const existingCustomer = customers.find(
          c => c.phone.trim() === this.customerPhone.trim()
        );

        if (existingCustomer && existingCustomer.id) {
          this.createRental(existingCustomer.id);
        } else {
          const newCustomer: Customer = {
            name: this.customerName.trim(),
            phone: this.customerPhone.trim()
          };

          this.customerService.addCustomer(newCustomer).subscribe({
            next: (customer) => {
              if (!customer.id) {
                this.bookingLoading = false;
                alert('Customer was created, but no customer ID was returned.');
                return;
              }

              this.createRental(customer.id);
            },
            error: () => {
              this.bookingLoading = false;
              alert('Could not register customer.');
            }
          });
        }
      },
      error: () => {
        this.bookingLoading = false;
        alert('Could not check customer information.');
      }
    });
  }

  private createRental(customerId: number): void {
    if (!this.selectedCar || !this.selectedCar.id) return;

    this.rentalService.rentCar(
      this.selectedCar.id,
      customerId,
      this.rentalDays
    ).subscribe({
      next: () => {
        this.bookingLoading = false;
        this.showRentModal = false;
        this.selectedCar = null;

        alert('Your car has been booked successfully!');

        this.loadCars();
      },
      error: () => {
        this.bookingLoading = false;
        alert('Could not complete rental. Please try again.');
      }
    });
  }

  nextPage(): void {
    if (this.page < this.totalPages - 1) {
      this.page++;
      this.loadCars();
    }
  }

  prevPage(): void {
    if (this.page > 0) {
      this.page--;
      this.loadCars();
    }
  }
}
