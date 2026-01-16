import { User, Product } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'user_1',
    email: 'john.doe@example.com',
    name: 'John Doe',
    role: 'user',
    phone: '+237 6 12 34 56 78',
    address: 'Yaoundé, Cameroun',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'pro_1',
    email: 'pro@ecosolar.cm',
    name: 'Expert Solaire',
    role: 'professional',
    phone: '+237 6 98 76 54 32',
    address: 'Douala, Cameroun',
    createdAt: '2023-11-10T10:00:00Z',
  },
  {
    id: 'admin_1',
    email: 'admin@ecosolar.cm',
    name: 'Admin Ecosolar',
    role: 'admin',
    createdAt: '2023-01-01T10:00:00Z',
  },
];

// Mock Products
export const mockProducts: Product[] = [
  {
    id: 'prod_1',
    name: 'Panneau Solaire 300W',
    category: 'panel',
    power: 300,
    price: 150000,
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400',
    description: 'Panneau monocristallin haute efficacité',
    inStock: true,
  },
  {
    id: 'prod_2',
    name: 'Batterie Lithium 5kWh',
    category: 'battery',
    power: 5000,
    price: 800000,
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400',
    description: 'Batterie longue durée pour stockage',
    inStock: true,
  },
  {
    id: 'prod_3',
    name: 'Kit Complet 3kW',
    category: 'kit',
    power: 3000,
    price: 1500000,
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400',
    description: 'Kit complet pour maison moyenne',
    inStock: true,
  },
];

// Helper pour simuler async
export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));