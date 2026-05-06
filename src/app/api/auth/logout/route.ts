import { NextResponse } from 'next/server';
import { clearAuthCookies } from '@/lib/auth';

export async function POST() {
  return clearAuthCookies(
    NextResponse.json({ message: 'Dang xuat thanh cong' })
  );
}
