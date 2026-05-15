/* eslint-disable @typescript-eslint/no-explicit-any */
import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

// GET: Lấy danh sách sản phẩm hoặc mã sản phẩm tiếp theo
export async function GET(req: NextRequest) {
  try {
    const currentUser = await getAuthenticatedUserFromRequest(req);

    if (!currentUser) {
      return NextResponse.json({ error: 'Chua dang nhap' }, { status: 401 });
    }

    if (currentUser.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const searchParams = req.nextUrl.searchParams;
    const listProducts = searchParams.get('list');

    // Nếu có query ?list=true, lấy danh sách sản phẩm
    if (listProducts === 'true') {
      const products = await db.query<any[]>(
        `SELECT * FROM products WHERE isActive = 1 ORDER BY productId`
      );

      return NextResponse.json({ data: products }, { status: 200 });
    }

    // Mặc định: lấy mã sản phẩm tiếp theo
    const result = await db.query<any[]>(
      `SELECT TOP 1 productId FROM products ORDER BY productId DESC`
    );

    let nextNumber = 1;

    if (result.length > 0) {
      const lastProductId = result[0].productId;
      // Extract số từ productId (VD: "P001" → 1, "P015" → 15)
      const match = lastProductId.match(/P(\d+)/);
      if (match) {
        nextNumber = parseInt(match[1], 10) + 1;
      }
    }

    // Kiểm tra không vượt quá P999
    if (nextNumber > 999) {
      return NextResponse.json(
        { error: 'Đã đạt giới hạn mã sản phẩm (P999)' },
        { status: 400 }
      );
    }

    // Format thành P001, P002, ..., P999
    const nextProductId = `P${nextNumber.toString().padStart(3, '0')}`;

    return NextResponse.json({ nextProductId }, { status: 200 });
  } catch (error) {
    console.error('Error getting products:', error);
    return NextResponse.json(
      { error: 'Lỗi khi lấy dữ liệu sản phẩm' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const currentUser = await getAuthenticatedUserFromRequest(req);

    if (!currentUser) {
      return NextResponse.json({ error: 'Chua dang nhap' }, { status: 401 });
    }

    if (currentUser.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json();

    const {
      productId,
      productName,
      description,
      price,
      stock,
      origin,
      weight,
      imageUrl,
      status,
      discountPercent,
    } = body;

    // Validate required fields
    if (
      !productId ||
      !productName ||
      price === undefined ||
      stock === undefined ||
      !imageUrl
    ) {
      return NextResponse.json(
        {
          error:
            'Thiếu thông tin bắt buộc: Tên sản phẩm, Giá, Số lượng tồn kho, và URL ảnh không được để trống',
        },
        { status: 400 }
      );
    }

    // Validate price >= 0
    if (price < 0) {
      return NextResponse.json(
        { error: 'Giá không được là số âm' },
        { status: 400 }
      );
    }

    // Validate stock > 0
    if (stock <= 0) {
      return NextResponse.json(
        { error: 'Số lượng tồn kho phải lớn hơn 0' },
        { status: 400 }
      );
    }

    // Check if productId already exists
    const existingProduct = await db.query<any[]>(
      `SELECT productId FROM products WHERE productId = ?`,
      [productId]
    );

    if (existingProduct.length > 0) {
      return NextResponse.json(
        { error: 'Mã sản phẩm đã tồn tại' },
        { status: 400 }
      );
    }

    // Insert new product
    await db.query(
      `INSERT INTO products (
        productId, 
        productName, 
        description, 
        price, 
        stock, 
        origin, 
        weight, 
        imageUrl, 
        status, 
        discountPercent,
        isActive,
        createdAt,
        updatedAt
      ) VALUES (
        ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, GETDATE(), GETDATE()
      )`,
      [
        productId,
        productName,
        description || null,
        price,
        stock,
        origin,
        weight,
        imageUrl || null,
        status || 'normal',
        discountPercent || 0,
      ]
    );

    return NextResponse.json(
      { message: 'Thêm sản phẩm thành công', productId },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error adding product:', error);
    return NextResponse.json(
      { error: 'Lỗi khi thêm sản phẩm' },
      { status: 500 }
    );
  }
}
