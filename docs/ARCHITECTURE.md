# Kiến Trúc Hệ Thống

```mermaid
flowchart LR
  Browser[Trình duyệt] --> App[Next.js App Router]
  App --> Proxy[proxy.ts / bảo vệ route]
  App --> API[API Routes]
  API --> Auth[Auth cookie ký số]
  API --> DB[(SQL Server)]
  App --> UI[Components / Hooks / Zustand]
  UI --> API
```

## Các Khối Chính

- `App Router`: quản lý route cho trang người dùng, admin và API.
- `proxy.ts`: chặn route admin và API nhạy cảm theo token đã ký.
- `API Routes`: xử lý auth, sản phẩm, đơn hàng và dashboard.
- `SQL Server`: lưu users, products, cart, orders và order_items.
- `Zustand`: quản lý giỏ hàng ở phía client.

## Luồng Đăng Nhập

1. Người dùng gửi email và mật khẩu tới `POST /api/auth`.
2. Server xác thực, tạo token ký số và set cookie `auth_token`.
3. `useAuth()` gọi `GET /api/auth/me` để lấy user hiện tại.
4. `proxy.ts` và API routes đọc cùng cookie để kiểm tra quyền.

## Luồng Tạo Đơn Hàng

1. Client gửi danh sách `productId` và `quantity`.
2. Server tự đọc giá và tồn kho từ bảng `products`.
3. Server tính tổng tiền, ghi `orders` và `order_items` trong transaction.
4. Tồn kho được trừ ngay trong cùng transaction.
