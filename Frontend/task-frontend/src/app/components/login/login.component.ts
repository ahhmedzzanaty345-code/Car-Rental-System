
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  username = '';
  password = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(): void {

    this.errorMessage = '';

    if (!this.username || !this.password) {
      this.errorMessage = 'Please enter username and password';
      return;
    }

    this.authService.login(this.username, this.password)
      .subscribe({

        next: (response) => {

          localStorage.setItem('token', response.token);
          localStorage.setItem('role', response.role);
          localStorage.setItem('username', response.username);

          if (response.role === 'ADMIN') {
            this.router.navigate(['/admin/dashboard']);
          } 
          else if (response.role === 'CUSTOMER') {
            this.router.navigate(['/cars']);
          }
          else {
            this.errorMessage = 'Unknown user role';
          }

        },

        error: (error) => {
          this.errorMessage = 'Invalid username or password';
          console.error('Login Error:', error);
        }

      });
  }
}
