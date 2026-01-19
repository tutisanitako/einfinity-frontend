import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { Product, ProductFilters } from '../../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  productType: 'camera' | 'lens' = 'camera';
  
  filters: ProductFilters = {};
  selectedBrand: string = '';
  selectedCategory: string = '';
  selectedMount: string = '';
  minPrice: number | undefined;
  maxPrice: number | undefined;

  brands = ['Sony', 'Nikon', 'Canon', 'Fujifilm', 'Olympus', 'Panasonic'];
  
  cameraCategories = [
    'Mirrorless Camera',
    'Compact Camera',
    'DSLR',
    'Batteries, Chargers and Grips',
    'Camera Accessories',
    'Flashes & Accessories'
  ];

  lensCategories = [
    'Zoom Lenses',
    'Prime Lenses',
    'Teleconverter',
    'Lens Filter',
    'Lens Hood'
  ];

  mounts = [
    'Canon EF-M (APS-C)',
    'Canon RF (APS-C)',
    'Canon RF (Full-Frame)',
    'Fuji X (APS-C)',
    'Fujifilm X (APS-C)',
    'Fujifilm G (Medium Format)',
    'Micro Four Thirds',
    'Nikon Z (APS-C)',
    'Nikon Z (Full-Frame)',
    'Sony E (APS-C)',
    'Sony E FE (Full-Frame)'
  ];

  miscFeatures = [
    'Build in Flash',
    'Build in ViewFinder',
    'Build-in Motor (Auto Focus)',
    'Image Stabilization',
    'Self-portrait',
    'Touch Screen',
    'Waterproof'
  ];

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.data.subscribe(data => {
      this.productType = data['type'] || 'camera';
      this.filters.product_type = this.productType;
    });

    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.selectedCategory = params['category'];
        this.filters.category = params['category'];
      }
      if (params['brand']) {
        this.selectedBrand = params['brand'];
        this.filters.brand = params['brand'];
      }
      this.loadProducts();
    });
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts(this.filters).subscribe({
      next: (response) => {
        this.products = response.data || response;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    this.filters = {
      product_type: this.productType,
      brand: this.selectedBrand || undefined,
      category: this.selectedCategory || undefined,
      mount: this.selectedMount || undefined,
      min_price: this.minPrice,
      max_price: this.maxPrice
    };

    this.loadProducts();
  }

  clearFilters(): void {
    this.selectedBrand = '';
    this.selectedCategory = '';
    this.selectedMount = '';
    this.minPrice = undefined;
    this.maxPrice = undefined;
    this.filters = { product_type: this.productType };
    this.loadProducts();
  }

  get categories(): string[] {
    return this.productType === 'camera' ? this.cameraCategories : this.lensCategories;
  }

  get pageTitle(): string {
    return this.productType === 'camera' ? 'Cameras' : 'Lenses';
  }
}