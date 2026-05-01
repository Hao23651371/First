import type { CartItem } from '@/data/gio-hang/du-lieu-gio-hang';
import { layAnhCartTrangSanPham } from './anh-cart-trang-san-pham';

type ProductLike = {
  id: string;
  name: string;
  price: number;
  unit?: string;
  image?: string;
  imageKey?: string;
  isOnSale?: boolean;
};

export function taoDuLieuCartTrangSanPham(product: ProductLike): Omit<CartItem, 'source'> {
  const originalPrice = product.isOnSale ? Math.ceil((product.price * 1.18) / 1000) * 1000 : undefined;
  const image = product.image ?? (product.imageKey ? layAnhCartTrangSanPham(product.imageKey) : '');

  return {
    id: product.id,
    name: product.name,
    price: product.price,
    image,
    quantity: 1,
    unit: product.unit ?? 'kg',
    originalPrice,
    saleLabel: product.isOnSale ? '-15% SALE' : undefined,
  };
}