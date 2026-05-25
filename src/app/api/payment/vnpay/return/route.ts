import { NextRequest, NextResponse } from 'next/server';
import { createHmac } from 'crypto';
import { connectDB } from '@/lib/mongodb';
import { OrderModel } from '@/lib/models/Order';

const VNP_HASHSECRET = process.env.VNPAY_HASH_SECRET ?? '';
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const isDemo = sp.get('demo') === '1';
  const secureHash = sp.get('vnp_SecureHash') ?? '';
  const responseCode = sp.get('vnp_ResponseCode') ?? '';
  const orderCode = sp.get('vnp_TxnRef') ?? '';

  if (!isDemo) {
    const vnpParams: Record<string, string> = {};
    sp.forEach((value, key) => {
      if (key !== 'vnp_SecureHash' && key !== 'vnp_SecureHashType') {
        vnpParams[key] = value;
      }
    });

    const sorted = Object.keys(vnpParams)
      .sort()
      .reduce<Record<string, string>>((acc, k) => {
        acc[k] = vnpParams[k];
        return acc;
      }, {});

    const signData = Object.entries(sorted)
      .map(([k, v]) => `${k}=${v}`)
      .join('&');

    const signed = createHmac('sha512', VNP_HASHSECRET)
      .update(Buffer.from(signData, 'utf-8'))
      .digest('hex');

    if (signed.toLowerCase() !== secureHash.toLowerCase()) {
      return NextResponse.redirect(
        `${BASE_URL}/order-success?vnpay=failed&reason=invalid`
      );
    }
  }

  if (responseCode === '00') {
    try {
      await connectDB();
      await OrderModel.updateOne(
        { orderCode },
        {
          $set: {
            paymentStatus: 'paid',
            orderStatus: 'confirmed',
            updatedAt: new Date().toISOString(),
          },
        }
      );
    } catch (err) {
      console.error('VNPay: failed to update order', err);
    }
    return NextResponse.redirect(
      `${BASE_URL}/order-success?vnpay=success&code=${orderCode}`
    );
  }

  return NextResponse.redirect(
    `${BASE_URL}/order-success?vnpay=failed&code=${orderCode}`
  );
}
