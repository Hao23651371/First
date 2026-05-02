import type { CartItem } from '@/data/gio-hang/du-lieu-gio-hang';
import { layAnhCartTrangSanPham } from './anh-cart-trang-san-pham';
import type { AnhSanPhamKey } from '@/data/san-pham/anh-san-pham';

type ProductLike = {
  id: string;
  name: string;
  price: number;
  unit?: string;
  image?: string;
  imageKey?: AnhSanPhamKey;
  isOnSale?: boolean;
};

/**
 * Creates a CartItem (without source) from a product.
 * @param product - The product data
 * @param quantity - Optional quantity (defaults to 1, must be >= 1)
 */
export function taoDuLieuCartTrangSanPham(product: ProductLike, quantity?: number): Omit<CartItem, 'source'> {
  const originalPrice = product.isOnSale ? Math.ceil((product.price * 1.18) / 1000) * 1000 : undefined;
  const image = product.image ?? (product.imageKey ? layAnhCartTrangSanPham(product.imageKey) : '');

  return {
    id: product.id,
    name: product.name,
    price: product.price,
    image,
    quantity: Math.max(1, quantity ?? 1),
    unit: product.unit ?? 'kg',
    originalPrice,
    saleLabel: product.isOnSale ? '-15% SALE' : undefined,
  };
}