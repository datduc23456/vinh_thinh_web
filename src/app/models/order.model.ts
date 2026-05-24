export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  image: string;
}

export interface Order {
  id?: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'confirmed';
  createdAt: Date;
}
