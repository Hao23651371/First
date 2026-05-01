import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { compare } from 'bcryptjs';
import db from '@/lib/db';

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
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  district?: string;
  ward?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LoginBody;
    const email = (body.email ?? '').trim();
    const password = (body.password ?? '').trim();

    if (!email || !password) {
      return NextResponse.json({ message: 'Vui long nhap day du thong tin.' }, { status: 400 });
    }

    const users = await db.query<any[]>(
      `
      SELECT TOP 1
        id,
        email,
        password,
        fullName,
        phone,
        address,
        city,
        district,
        ward,
        role
      FROM users
      WHERE email = ? AND isActive = 1
      `,
      [email]
    );

    const userRow = users[0];

    if (!userRow) {
      return NextResponse.json({ message: 'Sai tai khoan hoac mat khau.' }, { status: 401 });
    }

    const storedPassword = String(userRow.password ?? '');
    let passwordValid = false;

    if (storedPassword.startsWith('$2a$') || storedPassword.startsWith('$2b$') || storedPassword.startsWith('$2y$')) {
      try {
        passwordValid = await compare(password, storedPassword);
      } catch (error) {
        console.error('Password compare failed:', error);
        return NextResponse.json({ message: 'Du lieu mat khau trong database khong hop le.' }, { status: 500 });
      }
    } else {
      passwordValid = password === storedPassword;
    }

    if (!passwordValid) {
      return NextResponse.json({ message: 'Sai tai khoan hoac mat khau.' }, { status: 401 });
    }

    const user: User = {
      id: userRow.id,
      name: userRow.fullName ?? userRow.email ?? 'User',
      role: userRow.role === 'admin' ? 'admin' : 'user',
      email: userRow.email,
      phone: userRow.phone,
      address: userRow.address,
      city: userRow.city,
      district: userRow.district,
      ward: userRow.ward,
    };

    const token = randomUUID();
    const response = NextResponse.json(
      {
        message: 'Dang nhap thanh cong',
        token,
        user,
      },
      { status: 200 }
    );

    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60,
      path: '/',
    });
    response.cookies.set('user_role', user.role, {
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60,
      path: '/',
    });

    return response;
  } catch {
    return NextResponse.json({ message: 'Du lieu gui len khong hop le.' }, { status: 400 });
  }
}