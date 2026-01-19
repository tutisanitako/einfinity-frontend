import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../../services/admin.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './admin-products.component.html',
  styleUrls: ['../admin-dashboard/admin-dashboard.component.css', './admin-products.component.css']
})
export class AdminProductsComponent implements OnInit {
  products: Product[] = [];
  showModal = false;
  isEditing = false;
  currentProduct: Partial<Product> = {};

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.adminService.getAllProducts().subscribe({
      next: (products) => {
        this.products = products;
      },
      error: (error) => console.error('Error loading products:', error)
    });
  }

  openCreateModal(): void {
    this.isEditing = false;
    this.currentProduct = {
      name: '',
      description: '',
      price: 0,
      original_price: 0,
      image_url: '',
      product_type: 'camera',
      brand: '',
      category: '',
      mount: '',
      filter_size: '',
      stock: 0,
      is_featured: false,
      is_new_arrival: false
    };
    this.showModal = true;
  }

  openEditModal(product: Product): void {
    this.isEditing = true;
    this.currentProduct = { ...product };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.currentProduct = {};
  }

  saveProduct(): void {
    if (this.isEditing && this.currentProduct.id) {
      this.adminService.updateProduct(this.currentProduct.id, this.currentProduct).subscribe({
        next: () => {
          this.loadProducts();
          this.closeModal();
        },
        error: (error) => console.error('Error updating product:', error)
      });
    } else {
      this.adminService.createProduct(this.currentProduct).subscribe({
        next: () => {
          this.loadProducts();
          this.closeModal();
        },
        error: (error) => console.error('Error creating product:', error)
      });
    }
  }

  deleteProduct(id: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.adminService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts();
        },
        error: (error) => console.error('Error deleting product:', error)
      });
    }
  }
}