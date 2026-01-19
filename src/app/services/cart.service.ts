import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Cart } from '../models/cart.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<Cart>(this.getInitialCart());
  public cart$ = this.cartSubject.asObservable();

  constructor() {}

  private getInitialCart(): Cart {
    const stored = localStorage.getItem('cart');
    if (stored) {
      return JSON.parse(stored);
    }
    return { items: [], subtotal: 0, shipping: 0, total: 0 };
  }

  private saveCart(cart: Cart): void {
    localStorage.setItem('cart', JSON.stringify(cart));
    this.cartSubject.next(cart);
  }

  private calculateTotals(items: CartItem[]): { subtotal: number; shipping: number; total: number } {
    const subtotal = items.reduce((sum: number, item: CartItem) => sum + (item.product.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 0 : 0; // Free shipping
    const total = subtotal + shipping;
    return { subtotal, shipping, total };
  }

  addToCart(product: Product, quantity: number = 1): void {
    const cart = this.cartSubject.value;
    const existingItem = cart.items.find((item: CartItem) => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ product, quantity });
    }

    const totals = this.calculateTotals(cart.items);
    this.saveCart({ ...cart, ...totals });
  }

  removeFromCart(productId: number): void {
    const cart = this.cartSubject.value;
    cart.items = cart.items.filter((item: CartItem) => item.product.id !== productId);
    const totals = this.calculateTotals(cart.items);
    this.saveCart({ ...cart, ...totals });
  }

  updateQuantity(productId: number, quantity: number): void {
    const cart = this.cartSubject.value;
    const item = cart.items.find((item: CartItem) => item.product.id === productId);
    
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        const totals = this.calculateTotals(cart.items);
        this.saveCart({ ...cart, ...totals });
      }
    }
  }

  clearCart(): void {
    this.saveCart({ items: [], subtotal: 0, shipping: 0, total: 0 });
  }

  getCart(): Cart {
    return this.cartSubject.value;
  }

  getItemCount(): number {
    return this.cartSubject.value.items.reduce((sum: number, item: CartItem) => sum + item.quantity, 0);
  }
}