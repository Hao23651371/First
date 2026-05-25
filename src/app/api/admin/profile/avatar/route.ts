import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { UserModel } from '@/lib/models/User';

export async function PUT(req: NextRequest) {
  const currentUser = await getAuthenticatedUserFromRequest(req);
  if (!currentUser)
    return NextResponse.json({ message: 'Chưa đăng nhập' }, { status: 401 });
  if (currentUser.role !== 'admin')
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });

  const body = (await req.json()) as { avatarUrl?: string };
  const avatarUrl = String(body.avatarUrl ?? '').trim();

  if (!avatarUrl) {
    return NextResponse.json(
      { message: 'URL ảnh không hợp lệ.' },
      { status: 400 }
    );
  }

  await connectDB();
  const result = await UserModel.updateOne(
    { id: currentUser.id },
    { $set: { avatar: avatarUrl, updatedAt: new Date().toISOString() } }
  );

  if (result.matchedCount === 0) {
    return NextResponse.json(
      { message: `Không tìm thấy tài khoản (id: ${currentUser.id})` },
      { status: 404 }
    );
  }

  return NextResponse.json({
    message: 'Cập nhật avatar thành công!',
    avatarUrl,
  });
}
