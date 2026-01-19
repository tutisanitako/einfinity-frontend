export interface Order {
  id?: number;
  user_id?: number;
  recipient_name: string;
  email: string;
  phone: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state?: string;
  postal_code: string;
  country: string;
  subtotal: number;
  shipping: number;
  total: number;
  status?: string;
  items: OrderItem[];
  created_at?: string;
}

export interface OrderItem {
  product_id: number;
  quantity: number;
  price: number;
}