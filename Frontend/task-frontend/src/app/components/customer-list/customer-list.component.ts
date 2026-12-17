
import { Component, OnInit } from '@angular/core';
import { Customer } from '../../models/customer';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.component.html',
  styleUrls: ['./customer-list.component.css']
})
export class CustomerListComponent implements OnInit {

  customers: Customer[] = [];
  newCustomer: Customer = { name: '', phone: '' };

  searchTerm = '';
  showAddModal = false;

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.customerService.getCustomers().subscribe({
      next: (res) => this.customers = res,
      error: (err) => console.error('Error loading customers', err)
    });
  }

  get filteredCustomers(): Customer[] {
    const term = this.searchTerm.toLowerCase().trim();

    if (!term) {
      return this.customers;
    }

    return this.customers.filter(c =>
      c.name.toLowerCase().includes(term) ||
      c.phone.includes(term)
    );
  }

  openAddModal(): void {
    this.newCustomer = { name: '', phone: '' };
    this.showAddModal = true;
  }

  closeAddModal(): void {
    this.showAddModal = false;
  }

  addCustomer(): void {
    if (!this.newCustomer.name.trim() || !this.newCustomer.phone.trim()) {
      return;
    }

    this.customerService.addCustomer(this.newCustomer).subscribe({
      next: () => {
        this.closeAddModal();
        this.loadCustomers();
      },
      error: (err) => console.error('Error adding customer', err)
    });
  }

  deleteCustomer(id: number): void {
    if (confirm('Delete this customer?')) {
      this.customerService.deleteCustomer(id).subscribe({
        next: () => this.loadCustomers(),
        error: () => alert('Cannot delete: this customer has rentals')
      });
    }
  }
}
