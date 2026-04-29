export type OrderStatus = 'pending' | 'paid' | 'shipping' | 'completed';

export type OrderItem = {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  imageKey: string;
  lineTotal: number;
};

export type OrderBuyerSnapshot = {
  customerCode: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  avatar?: string;
};

export type Order = {
  id: string;
  code: string;
  userId: string;
  buyerSnapshot: OrderBuyerSnapshot;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  paidAt?: string;
  deliveredAt?: string;
};