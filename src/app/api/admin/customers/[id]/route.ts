import { NextResponse } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { UserModel } from '@/lib/models/User';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const currentUser = await getAuthenticatedUserFromRequest(request);

    if (!currentUser) {
      return NextResponse.json({ error: 'Chua dang nhap' }, { status: 401 });
    }

    if (currentUser.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { id } = await params;
    if (!id) {
      return NextResponse.json(
        { error: 'Mã khách hàng không hợp lệ' },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await UserModel.findOne({ id }).lean();
    if (!user || user.role !== 'customer') {
      return NextResponse.json(
        { error: 'Khách hàng không tồn tại' },
        { status: 404 }
      );
    }

    await UserModel.updateOne(
      { id },
      { $set: { isActive: false, updatedAt: new Date().toISOString() } }
    );

    return NextResponse.json(
      { message: 'Khách hàng đã được xóa thành công', id },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting admin customer:', error);
    return NextResponse.json(
      { error: 'Lỗi khi xóa khách hàng' },
      { status: 500 }
    );
  }
}
