import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { beforeEach, describe, it } from 'node:test';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule
      ],
      declarations: [
        AppComponent
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'task-frontend'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('task-frontend');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.content span')?.textContent).toContain('task-frontend app is running!');
  });
});
function expect<T>(actual: T): {
  toBeTruthy(): void;
  toEqual(expected: T): void;
  toContain(expected: unknown): void;
} {
  return {
    toBeTruthy(): void {
      if (!actual) {
        throw new Error(`Expected ${String(actual)} to be truthy`);
      }
    },
    toEqual(expected: T): void {
      if (actual !== expected) {
        throw new Error(`Expected ${String(actual)} to equal ${String(expected)}`);
      }
    },
    toContain(expected: unknown): void {
      if (
        (typeof actual !== 'string' && !Array.isArray(actual)) ||
        !String(actual).includes(String(expected))
      ) {
        throw new Error(`Expected ${String(actual)} to contain ${String(expected)}`);
      }
    },
  };
}

