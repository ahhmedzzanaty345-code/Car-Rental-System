
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Car, Page } from '../models/car';

@Injectable({ providedIn: 'root' })
export class CarService {

  private apiUrl = 'http://localhost:8080/api/cars';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getCars(page: number = 0, size: number = 5): Observable<Page<Car>> {
    return this.http.get<Page<Car>>(
      `${this.apiUrl}?page=${page}&size=${size}`,
      { headers: this.getHeaders() }
    );
  }

  addCar(car: Car): Observable<Car> {
    return this.http.post<Car>(
      this.apiUrl,
      car,
      { headers: this.getHeaders() }
    );
  }

  updateCar(id: number, car: Car): Observable<Car> {
    return this.http.put<Car>(
      `${this.apiUrl}/${id}`,
      car,
      { headers: this.getHeaders() }
    );
  }

  deleteCar(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`,
      { headers: this.getHeaders() }
    );
  }

  getAvailableCars(): Observable<Car[]> {
    return this.http.get<Car[]>(
      `${this.apiUrl}/available`,
      { headers: this.getHeaders() }
    );
  }
}
