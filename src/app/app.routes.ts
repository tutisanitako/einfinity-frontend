import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductsComponent } from './pages/products/products.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { CartComponent } from './pages/cart/cart.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { OrderSuccessComponent } from './pages/order-success/order-success.component';
import { AdminDashboardComponent } from './pages/admin/admin-dashboard/admin-dashboard.component';
import { AdminProductsComponent } from './pages/admin/admin-products/admin-products.component';
import { AdminOrdersComponent } from './pages/admin/admin-orders/admin-orders.component';
import { AdminUsersComponent } from './pages/admin/admin-users/admin-users.component';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'cameras', component: ProductsComponent, data: { type: 'camera' } },
  { path: 'lenses', component: ProductsComponent, data: { type: 'lens' } },
  { path: 'products/:id', component: ProductDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'order-success', component: OrderSuccessComponent },
  
  // Admin routes
  { 
    path: 'admin', 
    component: AdminDashboardComponent,
    canActivate: [adminGuard]
  },
  { 
    path: 'admin/products', 
    component: AdminProductsComponent,
    canActivate: [adminGuard]
  },
  { 
    path: 'admin/orders', 
    component: AdminOrdersComponent,
    canActivate: [adminGuard]
  },
  { 
    path: 'admin/users', 
    component: AdminUsersComponent,
    canActivate: [adminGuard]
  },
  
  { path: '**', redirectTo: '' }
];