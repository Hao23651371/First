import { NextRequest, NextResponse } from 'next/server';
import { createHmac } from 'crypto';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

const VNP_URL = 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html';
const VNP_TMNCODE = process.env.VNPAY_TMN_CODE ?? '';
const VNP_HASHSECRET = process.env.VNPAY_HASH_SECRET ?? '';
const VNP_RETURNURL =
  process.env.VNPAY_RETURN_URL ??
  'http://localhost:3000/api/payment/vnpay/return';

function sortObject(obj: Record<string, string>) {
  return Object.keys(obj)
    .sort()
    .reduce<Record<string, string>>((acc, key) => {
      acc[key] = obj[key];
      return acc;
    }, {});
}

const isDemoMode = !VNP_TMNCODE || VNP_TMNCODE === 'YOUR_TMN_CODE';

export async function POST(req: NextRequest) {
  const body = (await req.json()) as {
    orderCode: string;
    amount: number;
    orderInfo?: string;
  };
  const { orderCode, amount, orderInfo } = body;

  if (!orderCode || !amount) {
    return NextResponse.json(
      { message: 'Thiếu thông tin đơn hàng' },
      { status: 400 }
    );
  }

  if (isDemoMode) {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
    const demoUrl = `${baseUrl}/api/payment/vnpay/return?vnp_ResponseCode=00&vnp_TxnRef=${orderCode}&demo=1`;
    return NextResponse.json({ paymentUrl: demoUrl });
  }

  const user = await getAuthenticatedUserFromRequest(req);
  if (!user)
    return NextResponse.json({ message: 'Chưa đăng nhập' }, { status: 401 });

  const vnTime = new Date(Date.now() + 7 * 60 * 60 * 1000);
  const createDate = vnTime
    .toISOString()
    .replace(/[-:T.Z]/g, '')
    .slice(0, 14);

  const ipAddr =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    '127.0.0.1';

  const vnpParams: Record<string, string> = {
    vnp_Version: '2.1.0',
    vnp_Command: 'pay',
    vnp_TmnCode: VNP_TMNCODE,
    vnp_Amount: String(Math.round(amount) * 100),
    vnp_CurrCode: 'VND',
    vnp_TxnRef: orderCode,
    vnp_OrderInfo: (orderInfo ?? `Thanh toan don hang ${orderCode}`).replace(
      /[^\w\s]/g,
      ''
    ),
    vnp_OrderType: 'other',
    vnp_Locale: 'vn',
    vnp_ReturnUrl: VNP_RETURNURL,
    vnp_IpAddr: ipAddr,
    vnp_CreateDate: createDate,
  };

  const sorted = sortObject(vnpParams);

  // Signature uses raw (non-URL-encoded) values
  const signData = Object.entries(sorted)
    .map(([k, v]) => `${k}=${v}`)
    .join('&');

  const secureHash = createHmac('sha512', VNP_HASHSECRET)
    .update(Buffer.from(signData, 'utf-8'))
    .digest('hex');

  const paymentUrl = `${VNP_URL}?${new URLSearchParams({ ...sorted, vnp_SecureHash: secureHash }).toString()}`;

  return NextResponse.json({ paymentUrl });
}
