import { NextResponse } from 'next/server';

export async function POST() {
  const response = NextResponse.json({ message: 'Dang xuat thanh cong' });

  // Clear auth cookies
  response.cookies.set('auth_token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  response.cookies.set('user_role', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });

  // Also clear old cookie keys for compatibility
  response.cookies.set('demo_token', '', {
    path: '/',
    maxAge: 0,
  });
  response.cookies.set('demo_role', '', {
    path: '/',
    maxAge: 0,
  });

  return response;
}