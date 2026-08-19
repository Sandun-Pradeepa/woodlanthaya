export interface Product {
  id: string;
  title: string;
  sinhalaTitle?: string;
  category: 'Keychains' | 'Home Decor' | 'Wooden Toys' | 'Custom Gifts' | 'Carved Wall Art' | string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  shortDescription: string;
  description: string;
  woodType: string;
  dimensions: string;
  weight: string;
  finish: string;
  inStock: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  images: string[];
  customizable?: boolean;
  customizationPrompt?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  customEngraving?: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  productTitle: string;
  avatar?: string;
}

export type ActivePage = 'home' | 'product-detail' | 'about' | 'contact' | 'custom-order';

export interface CurrencyConfig {
  code: 'LKR' | 'USD' | 'EUR' | 'GBP' | 'AUD';
  symbol: string;
  rate: number; // multiplier from LKR
}
