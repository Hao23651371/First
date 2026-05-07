import type { Product } from '@/types';
import { ANH_SAN_PHAM, type AnhSanPhamKey } from './anh-san-pham';

export type SanPhamDuLieu = Omit<Product, 'image'> & {
  imageKey: AnhSanPhamKey;
};

// Dữ liệu sản phẩm đã chuyển sang src/data/mockData.ts
// File này giữ lại các hàm helper và kiểu dữ liệu

export function getLoaiIchSanPham(name: string): string {
  const normalized = name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

  if (normalized.includes('tao')) return 'Giàu vitamin C, chất xơ';
  if (normalized.includes('cam')) return 'Giàu vitamin C, tăng đề kháng';
  if (normalized.includes('buoi')) return 'Múi mọng, vị thanh mát';
  if (normalized.includes('chuoi')) return 'Giàu kali, tốt cho tim mạch';
  if (normalized.includes('viet quat') || normalized.includes('dau tay'))
    return 'Giàu chất chống oxy hóa';
  if (normalized.includes('sau rieng')) return 'Đậm vị, thơm béo đặc trưng';
  if (normalized.includes('mang cut')) return 'Ngọt dịu, hậu vị thanh';
  if (normalized.includes('chom chom') || normalized.includes('vai'))
    return 'Vị ngọt mát, dễ ăn';
  if (normalized.includes('dua hau') || normalized.includes('dua luoi'))
    return 'Mọng nước, giải nhiệt tốt';
  if (normalized.includes('du du')) return 'Mềm thơm, dễ tiêu hóa';
  if (normalized.includes('luu')) return 'Giàu polyphenol tự nhiên';
  if (normalized.includes('bo sap')) return 'Béo mịn, giàu chất béo tốt';
  if (normalized.includes('mit')) return 'Thơm nức, múi dày ngọt';
  if (normalized.includes('dao')) return 'Hương thơm nhẹ, vị ngọt';
  if (normalized.includes('nho')) return 'Hỗ trợ sức khỏe tim mạch';
  if (normalized.includes('xoai')) return 'Bổ sung vitamin A, C';
  if (normalized.includes('dua')) return 'Thanh mát, bổ sung điện giải';
  if (normalized.includes('man') || normalized.includes('mau'))
    return 'Vị chua ngọt, kích thích vị giác';
  if (normalized.includes('nhan') || normalized.includes('vai thieu'))
    return 'Vị ngọt thanh, hương thơm';
  if (normalized.includes('sapoche') || normalized.includes('hong xiem'))
    return 'Ngọt lịm, giàu năng lượng';

  const list = [
    'Tươi giòn, vị tự nhiên',
    'Ngọt dịu, dễ thưởng thức',
    'Mọng nước, thơm nhẹ',
    'Hậu vị thanh mát',
    'Chọn lọc chuẩn mỗi ngày',
  ] as const;
  const hash = normalized
    .split('')
    .reduce((tong, kyTu) => tong + kyTu.charCodeAt(0), 0);
  return list[hash % list.length];
}

export function getMoTaNganSanPham(name: string): string {
  const normalized = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  if (normalized.includes('tao')) return 'Giòn ngọt tự nhiên, phù hợp cho bữa sáng và salad.';
  if (normalized.includes('cam')) return 'Mọng nước, giàu vitamin C giúp tăng đề kháng mỗi ngày.';
  if (normalized.includes('chuoi')) return 'Mềm thơm, bổ sung năng lượng nhanh cho cơ thể.';
  if (normalized.includes('viet quat')) return 'Quả mọng đậm vị, giàu chất chống oxy hóa.';
  if (normalized.includes('xoai')) return 'Thơm dẻo, vị ngọt đậm đà từ trái chín cây.';
  if (normalized.includes('nho')) return 'Giòn tươi, vị ngọt thanh dễ dùng cho mọi lứa tuổi.';

  return 'Trái cây tươi chọn lọc, chất lượng ổn định mỗi ngày.';
}
