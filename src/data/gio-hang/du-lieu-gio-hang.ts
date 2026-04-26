export type CartSource = 'trang-chu' | 'san-pham' | 'khuyen-mai';

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  source: CartSource;
  quantity?: number;
  unit?: string;
  originalPrice?: number;
  saleLabel?: string;
};