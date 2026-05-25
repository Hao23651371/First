/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';
import { compare } from 'bcryptjs';
import db from '@/lib/db';
import {
  applyAuthCookies,
  createAuthToken,
  getAuthenticatedUserFromRequest,
  mapDbUserToAuthUser,
} from '@/lib/auth';

export async function GET(request: Request) {
  const user = await getAuthenticatedUserFromRequest(request);

  if (!user) {
    return NextResponse.json({ message: 'Chua dang nhap' }, { status: 401 });
  }

  return NextResponse.json(
    { user },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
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
      return NextResponse.json(
        { message: 'Vui long nhap day du thong tin.' },
        { status: 400 }
      );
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

    const userRow = users[0] as any;

    if (!userRow) {
      return NextResponse.json(
        { message: 'Email không tồn tại trong hệ thống.', field: 'email' },
        { status: 401 }
      );
    }

    const storedPassword = String(userRow.password ?? '');
    let passwordValid = false;

    if (
      storedPassword.startsWith('$2a$') ||
      storedPassword.startsWith('$2b$') ||
      storedPassword.startsWith('$2y$')
    ) {
      try {
        passwordValid = await compare(password, storedPassword);
      } catch (error) {
        console.error('Password compare failed:', error);
        return NextResponse.json(
          { message: 'Du lieu mat khau trong database khong hop le.' },
          { status: 500 }
        );
      }
    } else {
      passwordValid = password === storedPassword;
    }

    if (!passwordValid) {
      return NextResponse.json(
        { message: 'Mật khẩu không chính xác.', field: 'password' },
        { status: 401 }
      );
    }

    const user = mapDbUserToAuthUser(userRow);
    const token = await createAuthToken(user);
    const response = applyAuthCookies(
      NextResponse.json(
        {
          message: 'Dang nhap thanh cong',
          token,
          user,
        },
        { status: 200 }
      ),
      token,
      user.role
    );

    return response;
  } catch {
    return NextResponse.json(
      { message: 'Du lieu gui len khong hop le.' },
      { status: 400 }
    );
  }
}
