import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'auth route placeholder' });
}

type LoginBody = {
  email?: string;
  password?: string;
};

type DemoAccount = {
  email: string;
  password: string;
  id: string;
  name: string;
  role: 'user' | 'admin';
  token: string;
};

const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    email: '1',
    password: '1',
    id: 'demo-user',
    name: 'Demo User',
    role: 'user',
    token: 'demo-token-user',
  },
  {
    email: '2',
    password: '2',
    id: 'demo-admin',
    name: 'Admin User',
    role: 'admin',
    token: 'demo-token-admin',
  },
];

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LoginBody;
    const email = (body.email ?? '').trim();
    const password = (body.password ?? '').trim();

    if (!email || !password) {
      return NextResponse.json({ message: 'Vui long nhap day du thong tin.' }, { status: 400 });
    }

    const account = DEMO_ACCOUNTS.find((item) => item.email === email && item.password === password);

    if (account) {
      const response = NextResponse.json({
        message: 'Dang nhap thanh cong',
        token: account.token,
        user: {
          id: account.id,
          name: account.name,
          role: account.role,
        },
      });

      response.cookies.set('demo_token', account.token, {
        path: '/',
        sameSite: 'lax',
      });
      response.cookies.set('demo_role', account.role, {
        path: '/',
        sameSite: 'lax',
      });

      return response;
    }

    return NextResponse.json({ message: 'Sai tai khoan hoac mat khau.' }, { status: 401 });
  } catch {
    return NextResponse.json({ message: 'Du lieu gui len khong hop le.' }, { status: 400 });
  }
}