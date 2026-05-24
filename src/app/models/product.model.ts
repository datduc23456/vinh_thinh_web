export type ProductCategory = 'laptop' | 'desktop' | 'monitor' | 'accessory';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  image: string;
  imagePath?: string;
  specs: string[];
  description: string;
  rating: number;
  reviewCount: number;
  stock: number;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  laptop: 'Laptop',
  desktop: 'PC Desktop',
  monitor: 'Màn hình',
  accessory: 'Phụ kiện',
};
