import type { CartItem } from '@/data/gio-hang/du-lieu-gio-hang';
import type { SanPhamDuLieu } from '@/data/san-pham/du-lieu-san-pham';
import { layAnhCartTrangSanPham } from './anh-cart-trang-san-pham';

export function taoDuLieuCartTrangSanPham(product: SanPhamDuLieu): Omit<CartItem, 'source'> {
  const originalPrice = product.isOnSale ? Math.ceil((product.price * 1.18) / 1000) * 1000 : undefined;

  return {
    id: product.id,
    name: product.name,
    price: product.price,
    image: layAnhCartTrangSanPham(product.imageKey),
    quantity: 1,
    unit: product.unit,
    originalPrice,
    saleLabel: product.isOnSale ? '-15% SALE' : undefined,
  };
}