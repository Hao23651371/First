import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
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
    if (!productId || !productName || price === undefined || stock === undefined) {
      return NextResponse.json(
        { error: 'Thiếu thông tin bắt buộc' },
        { status: 400 }
      );
    }

    // Check if productId already exists
    const existingProduct = await db.query(
      `SELECT productId FROM products WHERE productId = @productId`,
      [{ name: 'productId', value: productId }]
    );

    if ((existingProduct as any[]).length > 0) {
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
        @productId,
        @productName,
        @description,
        @price,
        @stock,
        @origin,
        @weight,
        @imageUrl,
        @status,
        @discountPercent,
        1,
        GETDATE(),
        GETDATE()
      )`,
      [
        { name: 'productId', value: productId },
        { name: 'productName', value: productName },
        { name: 'description', value: description || null },
        { name: 'price', value: price },
        { name: 'stock', value: stock },
        { name: 'origin', value: origin },
        { name: 'weight', value: weight },
        { name: 'imageUrl', value: imageUrl || null },
        { name: 'status', value: status || 'normal' },
        { name: 'discountPercent', value: discountPercent || 0 },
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
