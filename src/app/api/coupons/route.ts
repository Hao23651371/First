import { NextRequest, NextResponse } from 'next/server';
import { validateCoupon, calculateDiscount } from '@/data/mockDb';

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
