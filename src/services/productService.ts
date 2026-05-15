const BASE = '/api';

export interface ProductListItem {
  productId: string;
  productName: string;
  price: number;
  stock: number;
  status: string;
  imageUrl?: string | null;
  origin?: string | null;
  weight?: string | null;
  description?: string | null;
  discountPercent?: number;
  isActive?: boolean;
}

export interface ProductCreatePayload {
  productId: string;
  productName: string;
  description?: string;
  price: number;
  stock: number;
  origin?: string;
  weight?: string;
  imageUrl?: string;
  status: string;
  discountPercent?: number;
}

export const productService = {
  async getAll(params?: { search?: string; status?: string; page?: number; pageSize?: number }) {
    const sp = new URLSearchParams();
    if (params?.search) sp.set('search', params.search);
    if (params?.status) sp.set('status', params.status);
    if (params?.page) sp.set('page', String(params.page));
    if (params?.pageSize) sp.set('pageSize', String(params.pageSize));
    const res = await fetch(`${BASE}/products?${sp.toString()}`);
    if (!res.ok) throw new Error('Không thể tải danh sách sản phẩm');
    return res.json() as Promise<{ data: ProductListItem[]; pagination?: object }>;
  },

  async getById(id: string) {
    const res = await fetch(`${BASE}/products/${id}`);
    if (!res.ok) throw new Error('Không tìm thấy sản phẩm');
    return res.json() as Promise<{ data: ProductListItem }>;
  },
};

export const adminProductService = {
  async getAll() {
    const res = await fetch(`${BASE}/admin/products?list=true`, {
      credentials: 'include',
    });
    if (!res.ok) throw new Error('Không thể tải danh sách sản phẩm');
    return res.json() as Promise<{ data: ProductListItem[] }>;
  },

  async create(payload: ProductCreatePayload) {
    const res = await fetch(`${BASE}/admin/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Thêm sản phẩm thất bại');
    return json as { message: string; product: ProductListItem };
  },

  async update(id: string, payload: Partial<ProductCreatePayload>) {
    const res = await fetch(`${BASE}/admin/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Cập nhật sản phẩm thất bại');
    return json as { message: string };
  },

  async delete(id: string) {
    const res = await fetch(`${BASE}/admin/products/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Xóa sản phẩm thất bại');
    return json as { message: string };
  },
};
