// Types globaux du projet Ecosolar

export type UserRole = 'user' | 'professional' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  address?: string;
  avatar?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'panel' | 'battery' | 'inverter' | 'kit';
  power: number; // en Watts
  price: number; // en FCFA
  image: string;
  description: string;
  inStock: boolean;
}

export interface Order {
  id: string;
  userId: string;
  products: { productId: string; quantity: number }[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'installed';
  deliveryAddress: string;
  deliveryLocation: { lat: number; lng: number };
  professionalId?: string;
  createdAt: string;
  estimatedDelivery?: string;
}

export interface Review {
  id: string;
  orderId: string;
  userId: string;
  rating: number;
  professionalRating?: number;
  productRating?: number;
  comment: string;
  images?: string[];
  createdAt: string;
}

export interface ConsumptionData {
  timestamp: string;
  consumption: number; // kWh
  production: number; // kWh
  batteryLevel: number; // %
}