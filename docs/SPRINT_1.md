# Sprint 1 — Khung dự án & Tính năng lõi

**Thời gian:** Tuần 1–2  
**Mục tiêu:** Dựng skeleton toàn bộ ứng dụng, thiết lập routing, dữ liệu, xác thực cơ bản và giỏ hàng.

---

## Mục tiêu sprint

- Khởi tạo dự án Next.js với App Router và TypeScript
- Thiết kế schema database (users, products, cart, orders, order_items)
- Xây dựng các trang chính cho người dùng
- Xây dựng layout admin cơ bản
- Tích hợp xác thực đăng nhập / đăng xuất
- Quản lý giỏ hàng phía client

---

## Công việc đã hoàn thành

### Khởi tạo & Cấu hình

| Công việc                                                            | Trạng thái |
| -------------------------------------------------------------------- | ---------- |
| Tạo project với `create-next-app` (App Router, TypeScript, Tailwind) | ✅         |
| Cấu hình `tsconfig.json` với path alias `@/*`                        | ✅         |
| Cấu hình ESLint 9 flat config + Prettier                             | ✅         |
| Tạo `next.config.ts` với remote image domains                        | ✅         |
| Thiết lập Husky + lint-staged pre-commit hooks                       | ✅         |

### Database & Dữ liệu

| Công việc                                                             | Trạng thái |
| --------------------------------------------------------------------- | ---------- |
| Thiết kế schema: `users`, `products`, `cart`, `orders`, `order_items` | ✅         |
| Tạo `mockData.ts` với 12 users, 30 sản phẩm, 27 đơn hàng              | ✅         |
| Tạo `mockDb.ts` — in-memory adapter với các hàm CRUD                  | ✅         |
| Tạo `lib/db.ts` — adapter layer có thể swap sang SQL Server           | ✅         |

### Trang người dùng

| Trang              | Route            | Trạng thái |
| ------------------ | ---------------- | ---------- |
| Trang chủ          | `/`              | ✅         |
| Danh sách sản phẩm | `/products`      | ✅         |
| Chi tiết sản phẩm  | `/products/[id]` | ✅         |
| Blog               | `/blog`          | ✅         |
| Chi tiết blog      | `/blog/[id]`     | ✅         |
| Khuyến mãi         | `/promotions`    | ✅         |
| Liên hệ            | `/contact`       | ✅         |
| Đăng nhập          | `/login`         | ✅         |
| Đăng ký            | `/register`      | ✅         |
| Giỏ hàng           | `/cart`          | ✅         |
| Thanh toán         | `/checkout`      | ✅         |
| Tài khoản          | `/account`       | ✅         |

### Trang admin

| Trang              | Route                | Trạng thái |
| ------------------ | -------------------- | ---------- |
| Dashboard          | `/admin`             | ✅         |
| Quản lý sản phẩm   | `/admin/inventory`   | ✅         |
| Quản lý đơn hàng   | `/admin/orders`      | ✅         |
| Chi tiết đơn hàng  | `/admin/orders/[id]` | ✅         |
| Quản lý khách hàng | `/admin/customers`   | ✅         |
| Báo cáo            | `/admin/reports`     | ✅         |

### API Routes

| Endpoint                                 | Trạng thái |
| ---------------------------------------- | ---------- |
| `POST /api/auth` — đăng nhập             | ✅         |
| `POST /api/auth/logout` — đăng xuất      | ✅         |
| `GET /api/products` — danh sách sản phẩm | ✅         |
| `GET /api/orders` — đơn hàng người dùng  | ✅         |
| `POST /api/orders` — tạo đơn hàng        | ✅         |

### State Management

| Công việc                                              | Trạng thái |
| ------------------------------------------------------ | ---------- |
| Tích hợp Zustand cho giỏ hàng                          | ✅         |
| Cart store với các actions: add, remove, update, clear | ✅         |

---

## Kết quả đạt được

- Ứng dụng chạy được end-to-end: duyệt sản phẩm → thêm giỏ → thanh toán → xem đơn hàng
- Admin có thể xem dashboard, danh sách đơn và sản phẩm
- Auth cơ bản hoạt động với cookie session

---

## Vấn đề phát sinh & hướng xử lý

| Vấn đề                                        | Hướng xử lý                              |
| --------------------------------------------- | ---------------------------------------- |
| Auth dùng localStorage — không bảo mật        | → Chuyển sang httpOnly cookie ở Sprint 2 |
| Giá đơn hàng tính phía client — dễ bị giả mạo | → Chuyển tính giá phía server ở Sprint 2 |
| Chưa có route protection                      | → Thêm `proxy.ts` middleware ở Sprint 2  |

---

## Việc chuyển sang Sprint 2

- Hoàn thiện auth với cookie ký số (HMAC-SHA256)
- Thêm middleware bảo vệ route admin và user
- Tính tổng tiền đơn hàng phía server
