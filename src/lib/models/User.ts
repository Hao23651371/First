import mongoose, { Schema, model, models } from 'mongoose';

export interface IUser {
  _id?: mongoose.Types.ObjectId;
  id: string; // Custom ID như U001, U002
  email: string;
  password: string;
  fullName: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  district: string | null;
  ward: string | null;
  role: 'admin' | 'customer';
  isActive: boolean;
  avatar: string | null;
  createdAt: string;
  updatedAt: string;
}

const UserSchema = new Schema<IUser>(
  {
    id: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    fullName: { type: String, default: null },
    phone: { type: String, default: null },
    address: { type: String, default: null },
    city: { type: String, default: null },
    district: { type: String, default: null },
    ward: { type: String, default: null },
    role: { type: String, enum: ['admin', 'customer'], default: 'customer' },
    isActive: { type: Boolean, default: true },
    avatar: { type: String, default: null },
    createdAt: { type: String },
    updatedAt: { type: String },
  },
  { timestamps: false, collection: 'users' }
);

export const UserModel = models.User ?? model<IUser>('User', UserSchema);
