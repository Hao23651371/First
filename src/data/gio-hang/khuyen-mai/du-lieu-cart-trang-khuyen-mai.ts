import type { CartItem } from '@/data/gio-hang/du-lieu-gio-hang';
import type { KhuyenMaiSanPham } from '@/data/khuyen-mai/du-lieu-khuyen-mai';
import { layAnhCartTrangKhuyenMai } from './anh-cart-trang-khuyen-mai';

export function taoDuLieuCartTrangKhuyenMai(product: KhuyenMaiSanPham): Omit<CartItem, 'source'> {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    image: layAnhCartTrangKhuyenMai(product.imageKey),
    quantity: 1,
    originalPrice: product.originalPrice,
    saleLabel: product.badge,
  };
}