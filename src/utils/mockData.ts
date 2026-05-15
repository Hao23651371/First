import { getMoTaNganSanPham } from '@/data/san-pham/du-lieu-san-pham';

export async function fetchProducts(): Promise<Record<string, unknown>[]> {
  const res = await fetch('/api/products');
  if (!res.ok) return [];
  const payload = await res.json();
  return Array.isArray(payload) ? payload : (payload?.data ?? []);
}

export { getMoTaNganSanPham as getProductShortDescription };
