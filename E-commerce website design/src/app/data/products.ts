export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  features: string[];
  tags?: string[];
}

export const categories = [
  { id: 'smartphones', name: 'Smartphones', icon: '📱' },
  { id: 'audio', name: 'Audio', icon: '🎧' },
  { id: 'wearables', name: 'Wearables', icon: '⌚' },
  { id: 'computers', name: 'Computers', icon: '💻' },
  { id: 'cameras', name: 'Cameras', icon: '📷' },
  { id: 'gaming', name: 'Gaming', icon: '🎮' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'ProMax Smartphone X',
    price: 999,
    originalPrice: 1199,
    category: 'smartphones',
    description: 'Experience the latest in mobile technology with stunning display and powerful performance.',
    image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbWFydHBob25lJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3ODE5NjU3ODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    reviews: 1250,
    inStock: true,
    features: [
      '6.7" OLED Display',
      '5G Connectivity',
      '256GB Storage',
      'Triple Camera System',
      'All-day Battery Life'
    ],
    tags: ['Featured', 'New Arrival']
  },
  {
    id: '2',
    name: 'Premium Wireless Headphones',
    price: 349,
    originalPrice: 449,
    category: 'audio',
    description: 'Immerse yourself in crystal-clear sound with active noise cancellation and premium comfort.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBhdWRpb3xlbnwxfHx8fDE3ODE5NjU3ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    reviews: 890,
    inStock: true,
    features: [
      'Active Noise Cancellation',
      '30-hour Battery Life',
      'Bluetooth 5.2',
      'Premium Sound Quality',
      'Comfortable Fit'
    ],
    tags: ['Best Seller', 'Featured']
  },
  {
    id: '3',
    name: 'Smart Watch Pro',
    price: 399,
    category: 'wearables',
    description: 'Track your fitness, monitor your health, and stay connected with this advanced smartwatch.',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHdhdGNoJTIwd2VhcmFibGV8ZW58MXx8fHwxNzgxOTY1NzgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.6,
    reviews: 654,
    inStock: true,
    features: [
      'Heart Rate Monitor',
      'GPS Tracking',
      'Water Resistant',
      '7-day Battery',
      'Sleep Tracking'
    ],
    tags: ['New Arrival']
  },
  {
    id: '4',
    name: 'UltraBook Laptop',
    price: 1299,
    originalPrice: 1499,
    category: 'computers',
    description: 'Powerful performance meets sleek design in this ultra-portable laptop perfect for professionals.',
    image: 'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3ODE5NjU3ODN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    reviews: 432,
    inStock: true,
    features: [
      '14" 4K Display',
      'Intel Core i7',
      '16GB RAM',
      '512GB SSD',
      'All-day Battery'
    ],
    tags: ['Featured', 'Best Seller']
  },
  {
    id: '5',
    name: 'Professional Camera Kit',
    price: 2499,
    category: 'cameras',
    description: 'Capture stunning photos and videos with this professional-grade camera system.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBwaG90b2dyYXBoeSUyMGVxdWlwbWVudHxlbnwxfHx8fDE3ODE5NjU3ODN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    reviews: 278,
    inStock: true,
    features: [
      '45MP Full-Frame Sensor',
      '4K Video Recording',
      'Image Stabilization',
      'Weather Sealed',
      'Dual Card Slots'
    ],
    tags: ['Featured']
  },
  {
    id: '6',
    name: 'Portable Bluetooth Speaker',
    price: 129,
    originalPrice: 179,
    category: 'audio',
    description: 'Take your music anywhere with this powerful, waterproof portable speaker.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBzcGVha2VyJTIwbXVzaWN8ZW58MXx8fHwxNzgxOTY1Nzg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.5,
    reviews: 1045,
    inStock: true,
    features: [
      'Waterproof (IPX7)',
      '12-hour Playtime',
      '360° Sound',
      'Built-in Microphone',
      'Compact Design'
    ],
    tags: ['Best Seller']
  },
  {
    id: '7',
    name: 'Gaming Console Elite',
    price: 499,
    category: 'gaming',
    description: 'Next-generation gaming console with stunning graphics and lightning-fast load times.',
    image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb25zb2xlJTIwY29udHJvbGxlcnxlbnwxfHx8fDE3ODE5NjU3ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    reviews: 2134,
    inStock: true,
    features: [
      '4K Gaming',
      '1TB Storage',
      'Ray Tracing',
      'Wireless Controller',
      'Game Library Access'
    ],
    tags: ['Featured', 'Best Seller']
  },
  {
    id: '8',
    name: 'Pro Tablet 12',
    price: 799,
    category: 'computers',
    description: 'Versatile tablet perfect for work and play with stunning display and all-day battery.',
    image: 'https://images.unsplash.com/photo-1521633286323-05b17f47cb74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWJsZXQlMjBkZXZpY2UlMjByZWFkaW5nfGVufDF8fHx8MTc4MTk2NTc4NHww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    reviews: 567,
    inStock: true,
    features: [
      '12.9" Retina Display',
      'Apple M2 Chip',
      '128GB Storage',
      'All-day Battery',
      'Apple Pencil Support'
    ],
    tags: ['New Arrival']
  },
  {
    id: '9',
    name: 'Budget Smartphone S',
    price: 299,
    category: 'smartphones',
    description: 'Affordable smartphone with essential features and reliable performance.',
    image: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbWFydHBob25lJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3ODE5NjU3ODF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.3,
    reviews: 892,
    inStock: true,
    features: [
      '6.1" LCD Display',
      '64GB Storage',
      'Dual Camera',
      'Long Battery Life',
      'Fast Charging'
    ]
  },
  {
    id: '10',
    name: 'Wireless Earbuds Pro',
    price: 199,
    originalPrice: 249,
    category: 'audio',
    description: 'True wireless earbuds with premium sound and active noise cancellation.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjBhdWRpb3xlbnwxfHx8fDE3ODE5NjU3ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.6,
    reviews: 1523,
    inStock: true,
    features: [
      'Active Noise Cancellation',
      '24h Total Battery',
      'Wireless Charging',
      'Sweat Resistant',
      'Touch Controls'
    ],
    tags: ['Best Seller']
  },
  {
    id: '11',
    name: 'Fitness Band',
    price: 79,
    category: 'wearables',
    description: 'Track your daily activity and sleep with this affordable fitness tracker.',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHdhdGNoJTIwd2VhcmFibGV8ZW58MXx8fHwxNzgxOTY1NzgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.4,
    reviews: 723,
    inStock: true,
    features: [
      'Heart Rate Monitor',
      'Step Counter',
      'Sleep Tracking',
      '10-day Battery',
      'Water Resistant'
    ]
  },
  {
    id: '12',
    name: 'Gaming Laptop Extreme',
    price: 1899,
    category: 'gaming',
    description: 'High-performance gaming laptop with powerful graphics and high refresh rate display.',
    image: 'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3ODE5NjU3ODN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    reviews: 345,
    inStock: true,
    features: [
      'RTX 4070 Graphics',
      '144Hz Display',
      '32GB RAM',
      '1TB SSD',
      'RGB Keyboard'
    ],
    tags: ['Featured']
  }
];
