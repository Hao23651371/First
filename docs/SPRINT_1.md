# Sprint 1

## Mục Tiêu

Xây dựng nền tảng của ứng dụng bán trái cây với routing, dữ liệu mẫu, auth cơ bản, giỏ hàng và các API lõi.

## Phạm Vi Đã Có

- Khung Next.js App Router.
- Trang chủ, sản phẩm, blog, giỏ hàng, thanh toán, tài khoản và dashboard admin.
- Database schema cho users, products, cart, orders, order_items.
- API cho auth, products và orders.
- State giỏ hàng bằng Zustand.

## Những Điểm Đã Cải Thiện Trong Repo Hiện Tại

- Auth dùng cookie ký số thay vì localStorage.
- Orders được tính tiền phía server.
- API admin được khóa theo quyền `admin`.
- Transaction cho đơn hàng dùng cùng connection.

## Việc Cần Làm Tiếp

- Bổ sung bộ test chạy được thực tế.
- Hoàn thiện CI/CD chạy lint, test và build.
- Bổ sung upload ảnh có preview và kiểm tra loại/dung lượng.
- Chuẩn hoá form validation bằng thư viện form riêng.
