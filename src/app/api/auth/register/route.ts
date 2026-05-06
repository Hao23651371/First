/* eslint-disable @typescript-eslint/no-explicit-any */
import { hash } from 'bcryptjs';
import { NextResponse } from 'next/server';
import db from '@/lib/db';
import {
  applyAuthCookies,
  createAuthToken,
  mapDbUserToAuthUser,
} from '@/lib/auth';

type RegisterBody = {
  fullName?: string;
  phone?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizeText(value: unknown) {
  return String(value ?? '').trim();
}

function extractNextUserNumber(lastId: unknown) {
  const match = String(lastId ?? '').match(/^U(\d+)$/i);
  if (!match) {
    return 1;
  }

  return Number(match[1]) + 1;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RegisterBody;
    const fullName = normalizeText(body.fullName);
    const phone = normalizeText(body.phone);
    const email = normalizeText(body.email).toLowerCase();
    const password = normalizeText(body.password);
    const confirmPassword = normalizeText(body.confirmPassword);

    if (!fullName || !phone || !email || !password) {
      return NextResponse.json(
        { message: 'Vui long nhap day du thong tin.' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { message: 'Email khong hop le.' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { message: 'Mat khau phai co it nhat 6 ky tu.' },
        { status: 400 }
      );
    }

    if (confirmPassword && confirmPassword !== password) {
      return NextResponse.json(
        { message: 'Xac nhan mat khau khong khop.' },
        { status: 400 }
      );
    }

    const existingUsers = await db.query<any[]>(
      `
      SELECT TOP 1 id
      FROM users
      WHERE email = ?
      `,
      [email]
    );

    if (existingUsers.length > 0) {
      return NextResponse.json(
        { message: 'Email da ton tai.' },
        { status: 409 }
      );
    }

    const lastUserRows = await db.query<any[]>(
      `
      SELECT TOP 1 id
      FROM users
      WHERE id LIKE 'U%'
      ORDER BY TRY_CAST(SUBSTRING(id, 2, 50) AS INT) DESC, id DESC
      `
    );

    const nextUserNumber = extractNextUserNumber((lastUserRows[0] as any)?.id);
    const userId = `U${String(nextUserNumber).padStart(3, '0')}`;
    const hashedPassword = await hash(password, 10);

    await db.query(
      `
      INSERT INTO users (
        id,
        email,
        password,
        fullName,
        phone,
        address,
        city,
        district,
        ward,
        role,
        isActive,
        createdAt,
        updatedAt
      ) VALUES (
        ?, ?, ?, ?, ?, NULL, NULL, NULL, NULL, 'user', 1, GETDATE(), GETDATE()
      )
      `,
      [userId, email, hashedPassword, fullName, phone]
    );

    const users = await db.query<any[]>(
      `
      SELECT TOP 1
        id,
        email,
        fullName,
        phone,
        address,
        city,
        district,
        ward,
        role
      FROM users
      WHERE id = ?
      `,
      [userId]
    );

    const userRow = users[0] as any;
    const user = mapDbUserToAuthUser(userRow);
    const token = await createAuthToken(user);
    const response = applyAuthCookies(
      NextResponse.json(
        {
          message: 'Dang ky thanh cong',
          token,
          user,
        },
        { status: 201 }
      ),
      token,
      user.role
    );

    return response;
  } catch (error) {
    console.error('Register error:', error);

    if (typeof error === 'object' && error && 'code' in error) {
      return NextResponse.json(
        { message: 'Khong the tao tai khoan. Vui long thu lai.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Du lieu gui len khong hop le.' },
      { status: 400 }
    );
  }
}
