import { ANH_KHUYEN_MAI, type KhuyenMaiAnhKey } from '@/data/khuyen-mai/anh-khuyen-mai';

export const ANH_CART_TRANG_KHUYEN_MAI = ANH_KHUYEN_MAI;

export function layAnhCartTrangKhuyenMai(imageKey: KhuyenMaiAnhKey): string {
  return ANH_CART_TRANG_KHUYEN_MAI[imageKey];
}