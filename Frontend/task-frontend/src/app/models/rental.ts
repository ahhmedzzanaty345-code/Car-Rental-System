import { Car } from './car';
import { Customer } from './customer';

export interface Rental {
  id?: number;
  car: Car;
  customer: Customer;
  days: number;
  totalPrice: number;
  returned: boolean;
}