import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials: LoginRequest = {
    email: '',
    password: ''
  };

  error = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(): void {
    // Validation
    if (!this.credentials.email || !this.credentials.password) {
      this.error = 'Please enter both email and password';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.credentials.email)) {
      this.error = 'Please enter a valid email address';
      return;
    }

    if (this.credentials.password.length < 6) {
      this.error = 'Password must be at least 6 characters';
      return;
    }

    this.error = '';
    this.loading = true;

    this.authService.login(this.credentials).subscribe({
      next: () => {
        // Check if coming from checkout
        const checkoutReturn = localStorage.getItem('checkoutReturn');
        if (checkoutReturn === 'true') {
          localStorage.removeItem('checkoutReturn');
          this.router.navigate(['/checkout']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (error) => {
        this.error = error.error?.error || 'Login failed. Please check your credentials.';
        this.loading = false;
      }
    });
  }
}