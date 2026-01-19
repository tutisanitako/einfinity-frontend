import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  newArrivals: Product[] = [];
  currentSlide = 0;
  
  slides = [
    {
      title: 'Cinema Line',
      subtitle: 'FX3',
      description: 'Full-Frame Cinema Camera',
      brand: 'SONY',
      image: 'https://images.unsplash.com/photo-1699967764049-f89f4cbd1c75?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      link: '/cameras',
      bgGradient: 'radial-gradient(circle at 30% 50%, rgba(255, 165, 0, 0.15) 0%, transparent 50%)'
    },
    {
      title: 'Alpha Series',
      subtitle: 'a7R V',
      description: '61MP Full-Frame Mirrorless',
      brand: 'SONY',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=600&fit=crop',
      link: '/cameras',
      bgGradient: 'radial-gradient(circle at 70% 50%, rgba(255, 165, 0, 0.15) 0%, transparent 50%)'
    },
    {
      title: 'Z Series',
      subtitle: 'Z8',
      description: 'Professional Mirrorless',
      brand: 'NIKON',
      image: 'https://images.unsplash.com/photo-1614122460206-6ebf07ee7203?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      link: '/cameras',
      bgGradient: 'radial-gradient(circle at 50% 50%, rgba(255, 193, 7, 0.15) 0%, transparent 50%)'
    }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadFeaturedProducts();
    this.loadNewArrivals();
    this.startSlideshow();
  }

  loadFeaturedProducts(): void {
    this.productService.getFeaturedProducts().subscribe({
      next: (products) => {
        this.featuredProducts = products;
      },
      error: (error) => console.error('Error loading featured products:', error)
    });
  }

  loadNewArrivals(): void {
    this.productService.getNewArrivals().subscribe({
      next: (products) => {
        this.newArrivals = products;
      },
      error: (error) => console.error('Error loading new arrivals:', error)
    });
  }

  startSlideshow(): void {
    setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  previousSlide(): void {
    this.currentSlide = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }
}