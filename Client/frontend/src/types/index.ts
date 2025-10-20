export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  isOnSale?: boolean;
  description?: string;
  image?: string;
  category: string;
  orderCount?: number;
  isBestSeller?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutForm {
  username: string;
  phone: string;
  address: string;
  area: string;
}

export type Area = {
  id: number;
  name: string;
  deliveryFee: number;
};