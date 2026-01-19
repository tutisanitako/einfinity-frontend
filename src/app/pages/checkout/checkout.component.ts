import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { Cart, CartItem } from '../../models/cart.model';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  cart: Cart | null = null;
  currentStep = 0; // Start at 0 for guest/login choice
  isAuthenticated = false;
  processing = false;
  errorMessage = '';
  isGuestCheckout = false;

  // Shipping information
  shippingInfo = {
    country: 'Spain',
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    postal_code: ''
  };

  // Contact information
  contactInfo = {
    recipient_name: '',
    phone: '',
    email: ''
  };

  // Payment information
  paymentInfo = {
    card_number: '',
    expiry_date: '',
    card_holder: '',
    cvv: '',
    billing_address: 'Belgium'
  };

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
  this.cartService.cart$.subscribe(cart => {
    this.cart = cart;
    if (cart.items.length === 0) {
      this.router.navigate(['/cart']);
    }
  });

  this.isAuthenticated = this.authService.isAuthenticated();
  
  // Autofill user information
  this.authService.currentUser$.subscribe(user => {
    if (user) {
      this.isAuthenticated = true;
      this.contactInfo.recipient_name = user.name;
      this.contactInfo.email = user.email;
      this.currentStep = 1; // Skip login/guest choice
    } else {
      this.isAuthenticated = false;
      this.currentStep = 0; // Show login/guest choice
    }
  });
}

  continueAsGuest(): void {
    this.isGuestCheckout = true;
    this.currentStep = 1;
  }

  goToLogin(): void {
    // Store return URL
    localStorage.setItem('checkoutReturn', 'true');
    this.router.navigate(['/login']);
  }

  nextStep(): void {
    if (this.validateCurrentStep()) {
      this.currentStep++;
      this.errorMessage = '';
    }
  }

  previousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    } else if (this.currentStep === 1 && !this.isAuthenticated) {
      this.currentStep = 0;
    }
    this.errorMessage = '';
  }

  validateCurrentStep(): boolean {
    if (this.currentStep === 1) {
      if (!this.shippingInfo.address_line1 || !this.shippingInfo.city || !this.shippingInfo.postal_code) {
        this.errorMessage = 'Please fill in all required shipping fields';
        return false;
      }
      return true;
    }
    if (this.currentStep === 2) {
      if (!this.contactInfo.recipient_name || !this.contactInfo.phone || !this.contactInfo.email) {
        this.errorMessage = 'Please fill in all required contact fields';
        return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.contactInfo.email)) {
        this.errorMessage = 'Please enter a valid email address';
        return false;
      }
      const phoneRegex = /^\d{9,15}$/;
      if (!phoneRegex.test(this.contactInfo.phone.replace(/\s/g, ''))) {
        this.errorMessage = 'Please enter a valid phone number (9-15 digits)';
        return false;
      }
      return true;
    }
    return true;
  }

  validatePayment(): boolean {
  // Card number validation (16 digits)
  const cardNumber = this.paymentInfo.card_number.replace(/\s/g, '');
  if (!cardNumber || cardNumber.length < 13) {
    this.errorMessage = 'Please enter a valid card number (13-16 digits)';
    return false;
  }

  // Expiry date validation (MM/YY)
  if (!this.paymentInfo.expiry_date || !/^\d{2}\/\d{2}$/.test(this.paymentInfo.expiry_date)) {
    this.errorMessage = 'Please enter expiry date in MM/YY format (e.g., 12/25)';
    return false;
  }

  const [month, year] = this.paymentInfo.expiry_date.split('/').map(Number);
  if (month < 1 || month > 12) {
    this.errorMessage = 'Invalid expiry month (must be 01-12)';
    return false;
  }

  const currentYear = new Date().getFullYear() % 100;
  const currentMonth = new Date().getMonth() + 1;
  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    this.errorMessage = 'Card has expired';
    return false;
  }

  // CVV validation (3-4 digits)
  if (!this.paymentInfo.cvv || !/^\d{3,4}$/.test(this.paymentInfo.cvv)) {
    this.errorMessage = 'Please enter a valid 3 or 4 digit CVV';
    return false;
  }

  // Card holder validation
  if (!this.paymentInfo.card_holder || this.paymentInfo.card_holder.trim().length < 3) {
    this.errorMessage = 'Please enter the card holder name';
    return false;
  }

  return true;
}

  submitOrder(): void {
  console.log('Submit order clicked'); // Debug
  console.log('Cart:', this.cart); // Debug
  console.log('Payment info:', this.paymentInfo); // Debug

  if (!this.cart || this.cart.items.length === 0) {
    this.errorMessage = 'Your cart is empty';
    return;
  }

  // Validate payment information
  console.log('Validating payment...'); // Debug
  if (!this.validatePayment()) {
    console.log('Payment validation failed:', this.errorMessage); // Debug
    return;
  }

  // Validate all required fields
  if (!this.contactInfo.recipient_name || !this.contactInfo.email || !this.contactInfo.phone) {
    this.errorMessage = 'Please fill in all contact information';
    return;
  }

  if (!this.shippingInfo.address_line1 || !this.shippingInfo.city || !this.shippingInfo.postal_code || !this.shippingInfo.country) {
    this.errorMessage = 'Please fill in all shipping information';
    return;
  }

  this.processing = true;
  this.errorMessage = '';

  const order: Order = {
    recipient_name: this.contactInfo.recipient_name.trim(),
    email: this.contactInfo.email.trim(),
    phone: this.contactInfo.phone.trim(),
    address_line1: this.shippingInfo.address_line1.trim(),
    address_line2: this.shippingInfo.address_line2?.trim() || '',
    city: this.shippingInfo.city.trim(),
    state: this.shippingInfo.state?.trim() || '',
    postal_code: this.shippingInfo.postal_code.trim(),
    country: this.shippingInfo.country,
    subtotal: this.cart.subtotal,
    shipping: this.cart.shipping,
    total: this.cart.total,
    items: this.cart.items.map((item: CartItem) => ({
      product_id: item.product.id,
      quantity: item.quantity,
      price: item.product.price
    }))
  };

  console.log('Submitting order:', order); // Debug

  this.orderService.createOrder(order).subscribe({
    next: (response) => {
      console.log('Order created successfully:', response);
      this.cartService.clearCart();
      const orderId = response.order?.id || Date.now();
      this.router.navigate(['/order-success'], { queryParams: { orderId } });
    },
    error: (error) => {
      console.error('Error creating order:', error);
      if (error.error && error.error.errors) {
        const errors = error.error.errors;
        this.errorMessage = Object.keys(errors).map(key => errors[key].join(', ')).join('; ');
      } else if (error.error && error.error.message) {
        this.errorMessage = error.error.message;
      } else {
        this.errorMessage = 'Failed to place order. Please try again.';
      }
      this.processing = false;
    }
  });
}
}