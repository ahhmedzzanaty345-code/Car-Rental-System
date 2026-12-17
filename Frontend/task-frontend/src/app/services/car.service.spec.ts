import { TestBed } from '@angular/core/testing';
import { CarService } from './car.service';

declare const describe: (description: string, specDefinitions: () => void) => void;
declare const beforeEach: (action: () => void) => void;
declare const it: (description: string, test: () => void) => void;
declare const expect: (actual: unknown) => { toBeTruthy: () => void };

describe('CarService', () => {
  let service: CarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});