import { NextRequest, NextResponse } from 'next/server';
import { compare, hash } from 'bcryptjs';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { UserModel } from '@/lib/models/User';

export async function POST(req: NextRequest) {
  const currentUser = await getAuthenticatedUserFromRequest(req);
  if (!currentUser) {
    return NextResponse.json({ message: 'Chưa đăng nhập' }, { status: 401 });
  }
  if (currentUser.role !== 'admin') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const body = (await req.json()) as {
    oldPassword?: string;
    newPassword?: string;
  };
  const oldPassword = String(body.oldPassword ?? '').trim();
  const newPassword = String(body.newPassword ?? '').trim();

  if (!oldPassword) {
    return NextResponse.json(
      { message: 'Vui lòng nhập mật khẩu cũ.', field: 'oldPassword' },
      { status: 400 }
    );
  }
  if (!newPassword || newPassword.length < 6) {
    return NextResponse.json(
      {
        message: 'Mật khẩu mới phải có ít nhất 6 ký tự.',
        field: 'newPassword',
      },
      { status: 400 }
    );
  }
  if (oldPassword === newPassword) {
    return NextResponse.json(
      { message: 'Mật khẩu mới phải khác mật khẩu cũ.', field: 'newPassword' },
      { status: 400 }
    );
  }

  await connectDB();
  const user = await UserModel.findOne({ id: currentUser.id });
  if (!user) {
    return NextResponse.json(
      { message: 'Không tìm thấy tài khoản.' },
      { status: 404 }
    );
  }

  const storedPassword = String(user.password ?? '');
  let passwordValid = false;

  if (
    storedPassword.startsWith('$2a$') ||
    storedPassword.startsWith('$2b$') ||
    storedPassword.startsWith('$2y$')
  ) {
    passwordValid = await compare(oldPassword, storedPassword);
  } else {
    passwordValid = oldPassword === storedPassword;
  }

  if (!passwordValid) {
    return NextResponse.json(
      { message: 'Mật khẩu cũ không chính xác.', field: 'oldPassword' },
      { status: 400 }
    );
  }

  const hashedNew = await hash(newPassword, 10);
  await UserModel.updateOne(
    { id: currentUser.id },
    { $set: { password: hashedNew, updatedAt: new Date().toISOString() } }
  );

  return NextResponse.json(
    { message: 'Đổi mật khẩu thành công!' },
    { status: 200 }
  );
}
