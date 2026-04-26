import { ANH_SAN_PHAM, type AnhSanPhamKey } from '@/data/san-pham/anh-san-pham';

export const ANH_CART_TRANG_SAN_PHAM = ANH_SAN_PHAM;

export function layAnhCartTrangSanPham(imageKey: AnhSanPhamKey): string {
  return ANH_CART_TRANG_SAN_PHAM[imageKey];
}