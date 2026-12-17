
import { Component, OnInit } from '@angular/core';
import { Car } from '../../models/car';
import { Customer } from '../../models/customer';
import { Rental } from '../../models/rental';
import { CarService } from '../../services/car.service';
import { CustomerService } from '../../services/customer.service';
import { RentalService } from '../../services/rental.service';

@Component({
  selector: 'app-rental-list',
  templateUrl: './rental-list.component.html',
  styleUrls: ['./rental-list.component.css']
})
export class RentalListComponent implements OnInit {

  rentals: Rental[] = [];
  availableCars: Car[] = [];
  customers: Customer[] = [];

  selectedCarId: number | null = null;
  selectedCustomerId: number | null = null;
  days = 1;

  showAddModal = false;
  searchTerm = '';
  selectedStatus = 'ALL';

  constructor(
    private rentalService: RentalService,
    private carService: CarService,
    private customerService: CustomerService
  ) {}

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    this.rentalService.getRentals().subscribe({
      next: res => this.rentals = res,
      error: err => console.error('Error loading rentals', err)
    });

    this.carService.getAvailableCars().subscribe({
      next: res => this.availableCars = res,
      error: err => console.error('Error loading cars', err)
    });

    this.customerService.getCustomers().subscribe({
      next: res => this.customers = res,
      error: err => console.error('Error loading customers', err)
    });
  }

  get activeRentals(): number {
    return this.rentals.filter(r => !r.returned).length;
  }

  get returnedRentals(): number {
    return this.rentals.filter(r => r.returned).length;
  }

  get filteredRentals(): Rental[] {
    const term = this.searchTerm.toLowerCase().trim();

    return this.rentals.filter(r => {
      const matchesSearch =
        `${r.car.brand} ${r.car.model}`.toLowerCase().includes(term) ||
        r.customer.name.toLowerCase().includes(term);

      const matchesStatus =
        this.selectedStatus === 'ALL' ||
        (this.selectedStatus === 'ACTIVE' && !r.returned) ||
        (this.selectedStatus === 'RETURNED' && r.returned);

      return matchesSearch && matchesStatus;
    });
  }

  openAddModal(): void {
    this.selectedCarId = null;
    this.selectedCustomerId = null;
    this.days = 1;
    this.showAddModal = true;
  }

  closeAddModal(): void {
    this.showAddModal = false;
  }

  get estimatedTotal(): number {
    const car = this.availableCars.find(c => c.id === this.selectedCarId);
    return car ? car.pricePerDay * this.days : 0;
  }

  rent(): void {
    if (
      this.selectedCarId === null ||
      this.selectedCustomerId === null ||
      !Number.isInteger(this.days) ||
      this.days < 1
    ) {
      alert('Choose a car, a customer, and valid rental days');
      return;
    }

    this.rentalService
      .rentCar(this.selectedCarId, this.selectedCustomerId, this.days)
      .subscribe({
        next: () => {
          this.closeAddModal();
          this.loadAll();
        },
        error: () => alert('Could not rent this car')
      });
  }

  returnCar(id: number): void {
    if (confirm('Are you sure you want to return this car?')) {
      this.rentalService.returnCar(id).subscribe({
        next: () => this.loadAll(),
        error: () => alert('Could not return this car')
      });
    }
  }
}
