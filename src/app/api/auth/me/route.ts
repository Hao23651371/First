import { NextResponse } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

export async function GET(request: Request) {
  const user = await getAuthenticatedUserFromRequest(request);

  if (!user) {
    return NextResponse.json({ message: 'Chua dang nhap' }, { status: 401 });
  }

  return NextResponse.json(
    { user },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}