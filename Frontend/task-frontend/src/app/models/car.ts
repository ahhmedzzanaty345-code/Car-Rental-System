export interface Car {
  id?: number;
  brand: string;
  model: string;
  pricePerDay: number;
  available: boolean;
  imageUrl?: string;
}
export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}