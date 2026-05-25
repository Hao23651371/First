import { NextRequest, NextResponse } from 'next/server';

interface Coupon {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  minOrder: number;
  maxUses: number;
  usedCount: number;
  expiresAt: string;
  isActive: boolean;
}

const defaultCoupons: Coupon[] = [
  {
    code: 'FRESH10',
    type: 'percent',
    value: 10,
    minOrder: 100000,
    maxUses: 999,
    usedCount: 0,
    expiresAt: '2027-12-31',
    isActive: true,
  },
  {
    code: 'SAVE50K',
    type: 'fixed',
    value: 50000,
    minOrder: 300000,
    maxUses: 100,
    usedCount: 12,
    expiresAt: '2027-12-31',
    isActive: true,
  },
  {
    code: 'NEWUSER',
    type: 'percent',
    value: 15,
    minOrder: 0,
    maxUses: 1,
    usedCount: 0,
    expiresAt: '2027-12-31',
    isActive: true,
  },
  {
    code: 'SUMMER20',
    type: 'percent',
    value: 20,
    minOrder: 200000,
    maxUses: 50,
    usedCount: 30,
    expiresAt: '2027-12-31',
    isActive: true,
  },
];

function validateCoupon(
  code: string,
  orderTotal: number
): { valid: boolean; coupon?: Coupon; message?: string } {
  const coupon =
    defaultCoupons.find((c) => c.code === code.toUpperCase()) ?? null;
  if (!coupon) return { valid: false, message: 'Mã giảm giá không tồn tại' };
  if (!coupon.isActive)
    return { valid: false, message: 'Mã giảm giá đã bị vô hiệu hóa' };
  if (new Date(coupon.expiresAt) < new Date())
    return { valid: false, message: 'Mã giảm giá đã hết hạn' };
  if (coupon.usedCount >= coupon.maxUses)
    return { valid: false, message: 'Mã giảm giá đã hết lượt sử dụng' };
  if (orderTotal < coupon.minOrder)
    return {
      valid: false,
      message: `Đơn hàng tối thiểu ${coupon.minOrder.toLocaleString('vi-VN')}đ để dùng mã này`,
    };
  return { valid: true, coupon };
}

function calculateDiscount(coupon: Coupon, subtotal: number): number {
  if (coupon.type === 'percent')
    return Math.round((subtotal * coupon.value) / 100);
  return Math.min(coupon.value, subtotal);
}

export async function POST(req: NextRequest) {
  try {
    const { code, orderTotal } = (await req.json()) as {
      code?: string;
      orderTotal?: number;
    };

    if (!code || typeof code !== 'string') {
      return NextResponse.json(
        { success: false, message: 'Vui lòng nhập mã giảm giá' },
        { status: 400 }
      );
    }
    if (typeof orderTotal !== 'number' || orderTotal < 0) {
      return NextResponse.json(
        { success: false, message: 'Giá trị đơn hàng không hợp lệ' },
        { status: 400 }
      );
    }

    const result = validateCoupon(code.trim(), orderTotal);
    if (!result.valid || !result.coupon) {
      return NextResponse.json(
        { success: false, message: result.message },
        { status: 400 }
      );
    }

    const discount = calculateDiscount(result.coupon, orderTotal);

    return NextResponse.json({
      success: true,
      coupon: {
        code: result.coupon.code,
        type: result.coupon.type,
        value: result.coupon.value,
        discount,
      },
      message: `Áp dụng thành công! Giảm ${discount.toLocaleString('vi-VN')}đ`,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: 'Có lỗi xảy ra' },
      { status: 500 }
    );
  }
}
