import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Order } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = 'http://localhost:8000/api/orders';

  constructor(private http: HttpClient) {}

  private transformOrder(order: any): any {
    return {
      ...order,
      subtotal: parseFloat(order.subtotal),
      shipping: parseFloat(order.shipping),
      total: parseFloat(order.total)
    };
  }

  createOrder(order: Order): Observable<any> {
    return this.http.post<any>(this.apiUrl, order).pipe(
      map(response => {
        if (response.order) {
          response.order = this.transformOrder(response.order);
        }
        return response;
      })
    );
  }

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(this.apiUrl).pipe(
      map(orders => orders.map(o => this.transformOrder(o)))
    );
  }

  getOrder(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.apiUrl}/${id}`).pipe(
      map(order => this.transformOrder(order))
    );
  }
}