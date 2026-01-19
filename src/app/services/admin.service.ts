import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product.model';
import { OrderWithDetails, UserWithDetails, AdminStats } from '../models/admin.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:8000/api/admin';

  constructor(private http: HttpClient) {}

  private transformProduct(product: any): Product {
    return {
      ...product,
      price: parseFloat(product.price),
      original_price: product.original_price ? parseFloat(product.original_price) : undefined
    };
  }

  private transformOrder(order: any): OrderWithDetails {
    return {
      ...order,
      subtotal: parseFloat(order.subtotal),
      shipping: parseFloat(order.shipping),
      total: parseFloat(order.total)
    };
  }

  // Dashboard
  getStats(): Observable<AdminStats> {
    return this.http.get<AdminStats>(`${this.apiUrl}/stats`);
  }

  // Products
  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products`).pipe(
      map(products => products.map(p => this.transformProduct(p)))
    );
  }

  createProduct(product: Partial<Product>): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/products`, product).pipe(
      map(p => this.transformProduct(p))
    );
  }

  updateProduct(id: number, product: Partial<Product>): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/products/${id}`, product).pipe(
      map(p => this.transformProduct(p))
    );
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/products/${id}`);
  }

  // Orders
  getAllOrders(): Observable<OrderWithDetails[]> {
    return this.http.get<OrderWithDetails[]>(`${this.apiUrl}/orders`).pipe(
      map(orders => orders.map(o => this.transformOrder(o)))
    );
  }

  updateOrderStatus(id: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/orders/${id}/status`, { status });
  }

  // Users
  getAllUsers(): Observable<UserWithDetails[]> {
    return this.http.get<UserWithDetails[]>(`${this.apiUrl}/users`);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/users/${id}`);
  }
}