import mongoose, { Schema, model, models } from 'mongoose';

export interface IProduct {
  _id?: mongoose.Types.ObjectId;
  productId: string;
  productName: string;
  description: string | null;
  price: number;
  stock: number;
  origin: string | null;
  weight: string | null;
  imageUrl: string | null;
  status: 'Hot' | 'Sale' | 'New' | 'normal';
  discountPercent: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

const ProductSchema = new Schema<IProduct>(
  {
    productId: { type: String, required: true, unique: true },
    productName: { type: String, required: true },
    description: { type: String, default: null },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    origin: { type: String, default: null },
    weight: { type: String, default: null },
    imageUrl: { type: String, default: null },
    status: {
      type: String,
      enum: ['Hot', 'Sale', 'New', 'normal'],
      default: 'normal',
    },
    discountPercent: { type: Number, default: 0, min: 0, max: 100 },
    isActive: { type: Boolean, default: true },
    createdAt: { type: String },
    updatedAt: { type: String },
  },
  { timestamps: false, collection: 'products' }
);

export const ProductModel =
  models.Product ?? model<IProduct>('Product', ProductSchema);
