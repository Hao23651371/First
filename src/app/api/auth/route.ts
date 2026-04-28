import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'auth route placeholder' });
}

type LoginBody = {
  email?: string;
  password?: string;
};

<<<<<<< HEAD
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
=======
type User = {
  id: string;
  name: string;
  role: 'user' | 'admin';
};

const DEMO_TOKEN = 'demo-token-' + Date.now();
>>>>>>> 792a56d (feat: implement complete auth system with user/admin roles)

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LoginBody;
    const email = (body.email ?? '').trim();
    const password = (body.password ?? '').trim();

    if (!email || !password) {
      return NextResponse.json({ message: 'Vui long nhap day du thong tin.' }, { status: 400 });
    }

<<<<<<< HEAD
    const account = DEMO_ACCOUNTS.find((item) => item.email === email && item.password === password);

    if (account) {
      const response = NextResponse.json({
        message: 'Dang nhap thanh cong',
        token: account.token,
        user: {
          id: account.id,
          name: account.name,
          role: account.role,
=======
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
>>>>>>> 792a56d (feat: implement complete auth system with user/admin roles)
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
<<<<<<< HEAD

      response.cookies.set('demo_token', account.token, {
        path: '/',
        sameSite: 'lax',
      });
      response.cookies.set('demo_role', account.role, {
        path: '/',
        sameSite: 'lax',
      });

=======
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
      
>>>>>>> 792a56d (feat: implement complete auth system with user/admin roles)
      return response;
    }

    return NextResponse.json({ message: 'Sai tai khoan hoac mat khau.' }, { status: 401 });
  } catch {
    return NextResponse.json({ message: 'Du lieu gui len khong hop le.' }, { status: 400 });
  }
}