const BASE = '/api';

export interface CustomerSummary {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  createdAt: string;
  orderCount: number;
  totalSpent: number;
  latestOrderCode?: string | null;
  latestOrderDate?: string | null;
  latestOrderStatus?: string | null;
}

export interface CreateCustomerPayload {
  fullName: string;
  email: string;
  phone: string;
  address?: string;
  password: string;
}

export const adminCustomerService = {
  async getAll() {
    const res = await fetch(`${BASE}/admin/customers`, {
      credentials: 'include',
    });
    if (!res.ok) throw new Error('Không thể tải danh sách khách hàng');
    return res.json() as Promise<{ data: CustomerSummary[] }>;
  },

  async create(payload: CreateCustomerPayload) {
    const res = await fetch(`${BASE}/admin/customers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Thêm khách hàng thất bại');
    return json as { message: string; user: { id: string; email: string } };
  },

  async delete(id: string) {
    const res = await fetch(`${BASE}/admin/customers/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Xóa khách hàng thất bại');
    return json as { message: string; id: string };
  },

  async getOrders(id: string) {
    const res = await fetch(`${BASE}/admin/customers/${id}/orders`, {
      credentials: 'include',
    });
    if (!res.ok) throw new Error('Không thể tải đơn hàng của khách');
    return res.json();
  },
};
