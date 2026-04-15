import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'auth route placeholder' });
}

type LoginBody = {
  email?: string;
  password?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LoginBody;
    const email = (body.email ?? '').trim();
    const password = (body.password ?? '').trim();

    if (!email || !password) {
      return NextResponse.json({ message: 'Vui long nhap day du thong tin.' }, { status: 400 });
    }

    if (email === '1' && password === '1') {
      return NextResponse.json({
        message: 'Dang nhap thanh cong',
        token: 'demo-token',
        user: {
          id: 'demo-user',
          name: 'Demo User',
          role: 'user',
        },
      });
    }

    return NextResponse.json({ message: 'Sai tai khoan hoac mat khau.' }, { status: 401 });
  } catch {
    return NextResponse.json({ message: 'Du lieu gui len khong hop le.' }, { status: 400 });
  }
}