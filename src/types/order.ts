export type OrderStatus = 'pending' | 'paid' | 'shipping' | 'completed';

export type Order = {
  id: string;
  userId: string;
  total: number;
  status: OrderStatus;
};