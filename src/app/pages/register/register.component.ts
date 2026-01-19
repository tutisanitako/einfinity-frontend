import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { RegisterRequest } from '../../models/user.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  userData: RegisterRequest = {
    name: '',
    email: '',
    password: '',
    password_confirmation: ''
  };

  error = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  register(): void {
    this.error = '';

    // Name validation
    if (!this.userData.name || this.userData.name.trim().length < 2) {
      this.error = 'Name must be at least 2 characters';
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.userData.email)) {
      this.error = 'Please enter a valid email address';
      return;
    }

    // Password validation
    if (this.userData.password.length < 6) {
      this.error = 'Password must be at least 6 characters';
      return;
    }

    // Password confirmation
    if (this.userData.password !== this.userData.password_confirmation) {
      this.error = 'Passwords do not match';
      return;
    }

    this.loading = true;

    this.authService.register(this.userData).subscribe({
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
        if (error.error?.errors) {
          const errors = error.error.errors;
          this.error = Object.keys(errors).map(key => errors[key].join(', ')).join('; ');
        } else {
          this.error = error.error?.message || 'Registration failed. Please try again.';
        }
        this.loading = false;
      }
    });
  }
}