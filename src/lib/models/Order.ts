import mongoose, { Schema, model, models } from 'mongoose';

export interface IOrderItem {
  orderItemId: number;
  orderId: number;
  productId: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  lineTotal: number;
}

export interface IOrder {
  _id?: mongoose.Types.ObjectId;
  orderId: number;
  orderCode: string;
  customerId: string;
  orderDate: Date;
  orderStatus: 'pending' | 'confirmed' | 'shipping' | 'completed' | 'cancelled';
  totalAmount: number;
  paymentMethod: string | null;
  paymentStatus: string;
  fullName: string | null;
  phone: string | null;
  address: string | null;
  shippingMethod: string | null;
  note: string | null;
  items?: IOrderItem[];
  createdAt?: Date;
  updatedAt?: Date;
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    orderItemId: { type: Number, required: true },
    orderId: { type: Number, required: true },
    productId: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    lineTotal: { type: Number, required: true },
  },
  { _id: false }
);

const OrderSchema = new Schema<IOrder>(
  {
    orderId: { type: Number, required: true, unique: true },
    orderCode: { type: String, default: '' },
    customerId: { type: String, required: true },
    orderDate: { type: Date, required: true },
    orderStatus: {
      type: String,
      enum: ['pending', 'confirmed', 'shipping', 'completed', 'cancelled'],
      default: 'pending',
    },
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, default: null },
    paymentStatus: { type: String, default: 'unpaid' },
    fullName: { type: String, default: null },
    phone: { type: String, default: null },
    address: { type: String, default: null },
    shippingMethod: { type: String, default: null },
    note: { type: String, default: null },
    items: { type: [OrderItemSchema], default: [] },
    createdAt: { type: Date },
    updatedAt: { type: Date },
  },
  { timestamps: false, collection: 'orders' }
);

export const OrderModel = models.Order ?? model<IOrder>('Order', OrderSchema);
