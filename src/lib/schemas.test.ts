import { describe, expect, it } from 'vitest';
import {
  adminProductSchema,
  checkoutSchema,
  loginSchema,
  registerSchema,
} from '@/lib/schemas';

describe('loginSchema', () => {
  it('rejects invalid email', () => {
    const result = loginSchema.safeParse({ email: 'abc', password: 'secret' });
    expect(result.success).toBe(false);
  });

  it('accepts a valid login payload', () => {
    const result = loginSchema.safeParse({
      email: 'admin@freshfruit.com',
      password: '123456',
    });
    expect(result.success).toBe(true);
  });
});

describe('registerSchema', () => {
  it('rejects mismatched passwords', () => {
    const result = registerSchema.safeParse({
      fullName: 'Nguyen Van A',
      phone: '0987654321',
      email: 'user@example.com',
      password: '123456',
      confirmPassword: '1234567',
    });

    expect(result.success).toBe(false);
  });

  it('accepts a valid register payload', () => {
    const result = registerSchema.safeParse({
      fullName: 'Nguyen Van A',
      phone: '0987654321',
      email: 'user@example.com',
      password: '123456',
      confirmPassword: '123456',
    });

    expect(result.success).toBe(true);
  });
});

describe('adminProductSchema', () => {
  it('accepts a valid product payload', () => {
    const result = adminProductSchema.safeParse({
      productId: 'P031',
      productName: 'Táo đỏ',
      description: 'Ngon ngọt, giòn',
      price: 45000,
      stock: 50,
      origin: 'Việt Nam',
      weight: '1kg',
      imageUrl: 'https://example.com/apple.jpg',
      status: 'normal',
      discountPercent: 0,
    });

    expect(result.success).toBe(true);
  });

  it('rejects stock <= 10', () => {
    const result = adminProductSchema.safeParse({
      productId: 'P032',
      productName: 'Táo đỏ',
      description: 'Ngon',
      price: 45000,
      stock: 10,
      origin: 'Việt Nam',
      weight: '1kg',
      imageUrl: 'https://example.com/apple.jpg',
      status: 'normal',
      discountPercent: 0,
    });

    expect(result.success).toBe(false);
  });

  it('rejects invalid weight format', () => {
    const result = adminProductSchema.safeParse({
      productId: 'P033',
      productName: 'Táo đỏ',
      description: 'Ngon',
      price: 45000,
      stock: 50,
      origin: 'Việt Nam',
      weight: 'abc',
      imageUrl: 'https://example.com/apple.jpg',
      status: 'normal',
      discountPercent: 0,
    });

    expect(result.success).toBe(false);
  });

  it('rejects Sale status with discountPercent = 0', () => {
    const result = adminProductSchema.safeParse({
      productId: 'P034',
      productName: 'Táo đỏ',
      description: 'Ngon',
      price: 45000,
      stock: 50,
      origin: 'Việt Nam',
      weight: '1kg',
      imageUrl: 'https://example.com/apple.jpg',
      status: 'Sale',
      discountPercent: 0,
    });

    expect(result.success).toBe(false);
  });
});

describe('checkoutSchema', () => {
  it('accepts a valid checkout payload', () => {
    const result = checkoutSchema.safeParse({
      fullName: 'Nguyen Van A',
      phone: '0987654321',
      email: 'user@example.com',
      address: '123 Nguyen Trai',
      ward: 'Phuong 1',
      district: 'Quan 5',
      province: 'TP. Ho Chi Minh',
    });

    expect(result.success).toBe(true);
  });

  it('rejects an incomplete checkout payload', () => {
    const result = checkoutSchema.safeParse({
      fullName: 'A',
      phone: '',
      email: 'bad-email',
      address: 'No',
      ward: '',
      district: '',
      province: '',
    });

    expect(result.success).toBe(false);
  });
});
