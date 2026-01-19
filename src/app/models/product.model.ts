export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  original_price?: number;
  image_url: string;
  product_type: 'camera' | 'lens';
  brand: string;
  category: string;
  mount?: string;
  filter_size?: string;
  misc_features?: any;
  stock: number;
  is_featured: boolean;
  is_new_arrival: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ProductFilters {
  product_type?: string;
  brand?: string;
  category?: string;
  mount?: string;
  min_price?: number;
  max_price?: number;
}