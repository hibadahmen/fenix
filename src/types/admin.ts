export type AdminRole =
  | "super_admin"
  | "product_manager"
  | "order_manager"
  | "support_agent";

export type Permission =
  | "dashboard:read"
  | "products:manage"
  | "orders:manage"
  | "stock:manage"
  | "customers:manage"
  | "catalog:manage"
  | "payments:manage"
  | "promotions:manage"
  | "reviews:manage"
  | "reports:read"
  | "admins:manage"
  | "settings:manage";

export type ProductStatus = "available" | "unavailable" | "archived";
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";
export type PaymentStatus = "paid" | "pending" | "failed" | "refunded";
export type ReviewStatus = "pending" | "approved" | "rejected";

export interface ProductVariant {
  size?: string;
  color?: string;
  model?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  brand: string;
  regularPrice: number;
  salePrice?: number;
  stock: number;
  images: string[];
  variants: ProductVariant[];
  sku: string;
  status: ProductStatus;
  lowStockThreshold: number;
  createdAt: string;
  sold: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  active: boolean;
  joinedAt: string;
  totalSpent: number;
  orderCount: number;
}

export interface Order {
  id: string;
  customer: Customer;
  items: OrderItem[];
  total: number;
  shippingAddress: string;
  paymentMethod: string;
  orderedAt: string;
  status: OrderStatus;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  type: "in" | "out";
  quantity: number;
  reason: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  productCount: number;
}

export interface Brand {
  id: string;
  name: string;
  productCount: number;
}

export interface Payment {
  id: string;
  orderId: string;
  customerName: string;
  amount: number;
  method: string;
  status: PaymentStatus;
  paidAt: string;
}

export interface Promotion {
  id: string;
  code: string;
  type: "percentage" | "fixed";
  value: number;
  startsAt: string;
  endsAt: string;
  target: string;
  active: boolean;
}

export interface Review {
  id: string;
  productName: string;
  customerName: string;
  rating: number;
  comment: string;
  response?: string;
  status: ReviewStatus;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  active: boolean;
}
