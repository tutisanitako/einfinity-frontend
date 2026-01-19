import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { User } from '../../models/user.model';
import { Observable } from 'rxjs';
import { Cart } from '../../models/cart.model';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, ConfirmDialogComponent],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  currentUser: User | null = null;
  cartItemCount = 0;
  showCameraMenu = false;
  showLensMenu = false;
  showCartDropdown = false;
  cart$!: Observable<Cart>;
  showLogoutConfirm = false;
  
  // Scroll handling
  private lastScrollTop = 0;
  isHeaderVisible = true;
  isScrolled = false;

  cameraTypes = [
    { name: 'Mirrorless Camera', value: 'Mirrorless Camera' },
    { name: 'Compact Camera', value: 'Compact Camera' },
    { name: 'DSLR', value: 'DSLR' },
    { name: 'Batteries, Chargers and Grips', value: 'Batteries, Chargers and Grips' },
    { name: 'Camera Accessories', value: 'Camera Accessories' },
    { name: 'Flashes & Accessories', value: 'Flashes & Accessories' }
  ];

  lensTypes = [
    { name: 'Zoom Lenses', value: 'Zoom Lenses' },
    { name: 'Prime Lenses', value: 'Prime Lenses' },
    { name: 'Teleconverter', value: 'Teleconverter' },
    { name: 'Lens Filter', value: 'Lens Filter' },
    { name: 'Lens Hood', value: 'Lens Hood' }
  ];

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cart$ = this.cartService.cart$;

    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    this.cartService.cart$.subscribe(cart => {
      this.cartItemCount = cart.items.reduce((sum: number, item) => sum + item.quantity, 0);
    });
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    this.isScrolled = scrollTop > 50;
    
    if (scrollTop > this.lastScrollTop && scrollTop > 100) {
      this.isHeaderVisible = false;
    } else {
      this.isHeaderVisible = true;
    }
    
    this.lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  }

  confirmLogout(): void {
    this.showLogoutConfirm = true;
  }

  logout(): void {
    this.showLogoutConfirm = false;
    this.authService.logout();
    this.router.navigate(['/']);
  }

  cancelLogout(): void {
    this.showLogoutConfirm = false;
  }

  navigateToCategory(type: 'camera' | 'lens', category?: string): void {
    const route = type === 'camera' ? '/cameras' : '/lenses';
    this.router.navigate([route], { queryParams: category ? { category } : {} });
    this.showCameraMenu = false;
    this.showLensMenu = false;
  }

  toggleCartDropdown(): void {
    this.showCartDropdown = !this.showCartDropdown;
  }

  removeFromCart(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  goToCart(): void {
    this.showCartDropdown = false;
    this.router.navigate(['/cart']);
  }

  goToCheckout(): void {
    this.showCartDropdown = false;
    this.router.navigate(['/checkout']);
  }
}