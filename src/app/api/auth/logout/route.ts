import { NextResponse } from 'next/server';

export async function POST() {
  const response = NextResponse.json({ message: 'Dang xuat thanh cong' });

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