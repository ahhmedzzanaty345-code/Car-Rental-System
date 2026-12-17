
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Rental } from '../models/rental';

@Injectable({ providedIn: 'root' })
export class RentalService {

  private apiUrl = 'http://localhost:8080/api/rentals';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getRentals(): Observable<Rental[]> {
    return this.http.get<Rental[]>(
      this.apiUrl,
      { headers: this.getHeaders() }
    );
  }

  rentCar(carId: number, customerId: number, days: number): Observable<Rental> {
    return this.http.post<Rental>(
      `${this.apiUrl}?carId=${carId}&customerId=${customerId}&days=${days}`,
      {},
      { headers: this.getHeaders() }
    );
  }

  returnCar(id: number): Observable<Rental> {
    return this.http.put<Rental>(
      `${this.apiUrl}/${id}/return`,
      {},
      { headers: this.getHeaders() }
    );
  }
}
