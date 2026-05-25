import { NextResponse } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { UserModel } from '@/lib/models/User';

export async function GET(request: Request) {
  const user = await getAuthenticatedUserFromRequest(request);

  if (!user) {
    return NextResponse.json({ message: 'Chua dang nhap' }, { status: 401 });
  }

  // Fetch avatar từ MongoDB (không có trong JWT token)
  let avatar: string | null = null;
  try {
    await connectDB();
    const dbUser = await UserModel.findOne({ id: user.id }).lean();
    avatar = dbUser?.avatar ?? null;
  } catch {
    // không block nếu DB lỗi
  }

  return NextResponse.json(
    { user: { ...user, avatar } },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}
