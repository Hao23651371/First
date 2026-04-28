import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'auth route placeholder' });
}

type LoginBody = {
  email?: string;
  password?: string;
};

type User = {
  id: string;
  name: string;
  role: 'user' | 'admin';
};

const DEMO_TOKEN = 'demo-token-' + Date.now();

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LoginBody;
    const email = (body.email ?? '').trim();
    const password = (body.password ?? '').trim();

    if (!email || !password) {
      return NextResponse.json({ message: 'Vui long nhap day du thong tin.' }, { status: 400 });
    }

    // User account
    if (email === '1' && password === '1') {
      const user: User = {
        id: 'user-1',
        name: 'User',
        role: 'user',
      };

      const response = NextResponse.json(
        {
          message: 'Dang nhap thanh cong',
          token: DEMO_TOKEN,
          user,
        },
        { status: 200 }
      );
      
      // Set auth token in cookie (httpOnly for security)
      response.cookies.set('auth_token', DEMO_TOKEN, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60, // 24 hours
      });
      response.cookies.set('user_role', 'user', {
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60,
      });
      
      return response;
    }

    // Admin account
    if (email === '2' && password === '2') {
      const admin: User = {
        id: 'admin-1',
        name: 'Admin User',
        role: 'admin',
      };

      const response = NextResponse.json(
        {
          message: 'Dang nhap thanh cong',
          token: DEMO_TOKEN,
          user: admin,
        },
        { status: 200 }
      );
      
      // Set auth token in cookie (httpOnly for security)
      response.cookies.set('auth_token', DEMO_TOKEN, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60, // 24 hours
      });
      response.cookies.set('user_role', 'admin', {
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60,
      });
      
      return response;
    }

    return NextResponse.json({ message: 'Sai tai khoan hoac mat khau.' }, { status: 401 });
  } catch {
    return NextResponse.json({ message: 'Du lieu gui len khong hop le.' }, { status: 400 });
  }
}