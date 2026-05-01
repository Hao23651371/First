export type CartSource = 'trang-chu' | 'san-pham' | 'khuyen-mai';

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  source: CartSource;
  quantity: number; // Required, must be >= 1
  unit?: string;
  originalPrice?: number;
  saleLabel?: string;
};