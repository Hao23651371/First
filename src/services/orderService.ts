const BASE = '/api';

export interface OrderSummary {
  id: string;
  code: string;
  orderDate: string;
  orderStatus: string;
  totalAmount: number;
  paymentMethod?: string;
  paymentStatus?: string;
  fullName?: string;
  phone?: string;
  address?: string;
}

export interface OrderDetail extends OrderSummary {
  items: OrderItem[];
  note?: string;
  shippingMethod?: string;
}

export interface OrderItem {
  id: number;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  lineTotal: number;
  image?: string | null;
}

export interface CreateOrderPayload {
  fullName: string;
  phone: string;
  email?: string;
  address: string;
  ward: string;
  district: string;
  province: string;
  note?: string;
  shippingMethod: string;
  paymentMethod: string;
  items: { productId: string; quantity: number; unitPrice: number; discount?: number }[];
}

export const orderService = {
  async getMyOrders() {
    const res = await fetch(`${BASE}/orders`, { credentials: 'include' });
    if (!res.ok) throw new Error('Không thể tải đơn hàng');
    return res.json() as Promise<{ data: OrderSummary[] }>;
  },

  async getById(id: string) {
    const res = await fetch(`${BASE}/orders/${id}`, { credentials: 'include' });
    if (!res.ok) throw new Error('Không tìm thấy đơn hàng');
    return res.json() as Promise<{ data: OrderDetail }>;
  },

  async create(payload: CreateOrderPayload) {
    const res = await fetch(`${BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Đặt hàng thất bại');
    return json as { message: string; orderId: string; orderCode: string };
  },

  async cancel(id: string) {
    const res = await fetch(`${BASE}/orders/${id}/cancel`, {
      method: 'POST',
      credentials: 'include',
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Hủy đơn hàng thất bại');
    return json as { message: string };
  },
};

export const adminOrderService = {
  async getAll(params?: { status?: string; page?: number; pageSize?: number }) {
    const sp = new URLSearchParams();
    if (params?.status) sp.set('status', params.status);
    if (params?.page) sp.set('page', String(params.page));
    if (params?.pageSize) sp.set('pageSize', String(params.pageSize));
    const res = await fetch(`${BASE}/admin/orders?${sp.toString()}`, {
      credentials: 'include',
    });
    if (!res.ok) throw new Error('Không thể tải đơn hàng');
    return res.json() as Promise<{ data: OrderSummary[]; pagination?: object }>;
  },

  async updateStatus(id: string, status: string) {
    const res = await fetch(`${BASE}/admin/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ orderStatus: status }),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Cập nhật trạng thái thất bại');
    return json as { message: string };
  },
};
