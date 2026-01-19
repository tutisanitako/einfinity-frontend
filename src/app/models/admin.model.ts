export interface AdminStats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
}

export interface OrderWithDetails {
  id: number;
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
  status: string;
  created_at: string;
  items: any[];
}

export interface UserWithDetails {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
  email_verified_at?: string;
}