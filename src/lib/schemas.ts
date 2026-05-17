import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().email('Email không hợp lệ.'),
  password: z.string().trim().min(1, 'Vui lòng nhập mật khẩu.'),
});

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Vui lòng nhập họ và tên.'),
    phone: z.string().trim().min(8, 'Vui lòng nhập số điện thoại hợp lệ.'),
    email: z.string().trim().email('Email không hợp lệ.'),
    password: z.string().trim().min(6, 'Mật khẩu phải có ít nhất 6 ký tự.'),
    confirmPassword: z.string().trim().min(1, 'Vui lòng xác nhận mật khẩu.'),
  })
  .refine((value) => value.password === value.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Xác nhận mật khẩu không khớp.',
  });

export const adminProductSchema = z
  .object({
    productId: z.string().trim().min(1, 'Mã sản phẩm không hợp lệ.'),
    productName: z.string().trim().min(1, 'Tên sản phẩm không được để trống.'),
    description: z.string().trim().min(1, 'Mô tả không được để trống.'),
    price: z.coerce.number().min(1, 'Giá phải lớn hơn 0.'),
    stock: z.coerce.number().min(11, 'Số lượng tồn kho phải lớn hơn 10.'),
    origin: z.string().trim().min(1, 'Xuất xứ không được để trống.'),
    weight: z
      .string()
      .trim()
      .min(1, 'Trọng lượng không được để trống.')
      .regex(
        /^\d+(\.\d+)?\s*(g|kg|trái)$/i,
        'Trọng lượng phải có dạng số + đơn vị (vd: 1kg, 500g, 2 trái).'
      ),
    imageUrl: z.string().trim().url('URL ảnh sản phẩm không hợp lệ.'),
    status: z.enum(['Hot', 'Sale', 'New', 'normal']),
    discountPercent: z.coerce
      .number()
      .min(0, 'Phần trăm giảm giá phải từ 0-100.')
      .max(100, 'Phần trăm giảm giá phải từ 0-100.'),
  })
  .superRefine((data, ctx) => {
    if (data.status === 'Sale' && data.discountPercent < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['discountPercent'],
        message: 'Phần trăm giảm giá phải từ 1 đến 100 khi trạng thái là Sale.',
      });
    }
  });

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, 'Vui lòng nhập họ và tên.'),
  phone: z.string().trim().min(8, 'Vui lòng nhập số điện thoại hợp lệ.'),
  email: z.string().trim().email('Email không hợp lệ.'),
  address: z.string().trim().min(5, 'Vui lòng nhập địa chỉ.'),
  ward: z.string().trim().min(1, 'Vui lòng nhập phường/xã.'),
  district: z.string().trim().min(1, 'Vui lòng nhập quận/huyện.'),
  province: z.string().trim().min(1, 'Vui lòng nhập tỉnh/thành phố.'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type AdminProductFormValues = z.infer<typeof adminProductSchema>;
export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
