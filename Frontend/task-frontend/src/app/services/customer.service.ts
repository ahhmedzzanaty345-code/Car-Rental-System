
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer } from '../models/customer';

@Injectable({ providedIn: 'root' })
export class CustomerService {

  private apiUrl = 'http://localhost:8080/api/customers';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(
      this.apiUrl,
      { headers: this.getHeaders() }
    );
  }

  addCustomer(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(
      this.apiUrl,
      customer,
      { headers: this.getHeaders() }
    );
  }

  deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`,
      { headers: this.getHeaders() }
    );
  }
}
