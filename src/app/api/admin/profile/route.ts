import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { UserModel } from '@/lib/models/User';

export async function PUT(req: NextRequest) {
  const currentUser = await getAuthenticatedUserFromRequest(req);
  if (!currentUser) {
    return NextResponse.json({ message: 'Chưa đăng nhập' }, { status: 401 });
  }
  if (currentUser.role !== 'admin') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const body = (await req.json()) as {
    fullName?: string;
    email?: string;
    phone?: string;
  };
  const fullName = String(body.fullName ?? '').trim();
  const email = String(body.email ?? '')
    .trim()
    .toLowerCase();
  const phone = String(body.phone ?? '').trim();

  // Validation
  if (!fullName) {
    return NextResponse.json(
      { message: 'Họ và tên không được để trống.', field: 'fullName' },
      { status: 400 }
    );
  }
  if (fullName.length < 2) {
    return NextResponse.json(
      { message: 'Họ và tên phải có ít nhất 2 ký tự.', field: 'fullName' },
      { status: 400 }
    );
  }
  if (!email) {
    return NextResponse.json(
      { message: 'Email không được để trống.', field: 'email' },
      { status: 400 }
    );
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json(
      { message: 'Email không hợp lệ.', field: 'email' },
      { status: 400 }
    );
  }
  if (phone && !/^0\d{9}$/.test(phone)) {
    return NextResponse.json(
      {
        message: 'Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0.',
        field: 'phone',
      },
      { status: 400 }
    );
  }

  await connectDB();

  // Check email trùng với user khác
  const existing = await UserModel.findOne({
    email,
    id: { $ne: currentUser.id },
  }).lean();
  if (existing) {
    return NextResponse.json(
      {
        message: 'Email này đã được sử dụng bởi tài khoản khác.',
        field: 'email',
      },
      { status: 400 }
    );
  }

  await UserModel.updateOne(
    { id: currentUser.id },
    {
      $set: {
        fullName,
        email,
        phone: phone || null,
        updatedAt: new Date().toISOString(),
      },
    }
  );

  return NextResponse.json(
    { message: 'Cập nhật thông tin thành công!' },
    { status: 200 }
  );
}
