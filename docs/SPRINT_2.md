# Sprint 2 — Xác thực & Bảo vệ Route

**Thời gian:** Tuần 3–4  
**Mục tiêu:** Nâng cấp hệ thống xác thực lên chuẩn bảo mật, thêm middleware bảo vệ route, đảm bảo giá đơn hàng được tính phía server.

---

## Mục tiêu sprint

- Thay thế localStorage bằng httpOnly cookie cho session
- Triển khai JWT tự tạo với HMAC-SHA256 (không dùng thư viện ngoài)
- Thêm middleware `proxy.ts` kiểm tra quyền trên mọi route
- Khóa tất cả API admin bằng role check
- Tính giá đơn hàng hoàn toàn phía server
- Thêm API `GET /api/auth/me` và `POST /api/auth/register`

---

## Công việc đã hoàn thành

### Hệ thống xác thực

| Công việc                                                                     | Trạng thái |
| ----------------------------------------------------------------------------- | ---------- |
| Triển khai `lib/auth.ts` với HMAC-SHA256 dùng `crypto.subtle`                 | ✅         |
| JWT payload chứa: id, name, role, email, phone, address, city, district, ward | ✅         |
| Set cookie `auth_token` (httpOnly, secure, sameSite=lax, maxAge=86400)        | ✅         |
| Set cookie `user_role` (accessible từ JS, dùng cho UI routing)                | ✅         |
| Mã hoá password đăng ký bằng bcryptjs                                         | ✅         |
| `GET /api/auth/me` — trả về user từ cookie                                    | ✅         |
| `POST /api/auth/register` — validate + hash password + tạo user + set cookie  | ✅         |
| Logout xoá cả 4 cookies: `auth_token`, `user_role`, `demo_token`, `demo_role` | ✅         |

### Middleware Route Guard

| Công việc                                                            | Trạng thái |
| -------------------------------------------------------------------- | ---------- |
| Tạo `src/proxy.ts` (Next.js middleware)                              | ✅         |
| Bảo vệ `/admin/*` — yêu cầu đăng nhập + role admin                   | ✅         |
| Bảo vệ `/account`, `/checkout`, `/order-success` — yêu cầu đăng nhập | ✅         |
| Bảo vệ `/api/admin/*` — trả 401/403 JSON thay vì redirect            | ✅         |
| Redirect user đã đăng nhập khỏi `/login` và `/register`              | ✅         |
| Truyền `redirect` query param để quay lại trang gốc sau đăng nhập    | ✅         |

### Bảo mật đơn hàng

| Công việc                                                      | Trạng thái |
| -------------------------------------------------------------- | ---------- |
| Server tự đọc `price` và `discountPercent` từ DB khi tạo đơn   | ✅         |
| Tính `lineTotal = quantity × unitPrice − discount` phía server | ✅         |
| Client chỉ gửi `productId` và `quantity` — không gửi giá       | ✅         |
| Kiểm tra tồn kho trước khi tạo đơn                             | ✅         |
| Trừ stock trong transaction cùng với INSERT orders             | ✅         |

### Hook xác thực

| Công việc                                              | Trạng thái |
| ------------------------------------------------------ | ---------- |
| `useAuth()` hook gọi `GET /api/auth/me` để lấy session | ✅         |
| Xử lý trạng thái loading và error                      | ✅         |

---

## Kết quả đạt được

- Session an toàn với httpOnly cookie — không thể bị đánh cắp qua XSS
- Toàn bộ route admin được bảo vệ đồng nhất qua một middleware duy nhất
- Giá đơn hàng không thể bị giả mạo từ phía client
- Luồng đăng nhập → đặt hàng → xem đơn hàng hoạt động end-to-end với auth thật

---

## Vấn đề phát sinh & hướng xử lý

| Vấn đề                                                          | Hướng xử lý                             |
| --------------------------------------------------------------- | --------------------------------------- |
| Form login/register chưa có validation UI                       | → Thêm React Hook Form + Zod ở Sprint 3 |
| Data fetching dùng `useEffect` + `fetch` thô — không có caching | → Chuyển sang React Query ở Sprint 3    |
| Chưa có unit test cho auth logic                                | → Thêm test ở Sprint 3                  |

---

## Việc chuyển sang Sprint 3

- Tích hợp React Query cho toàn bộ data fetching
- Nâng form login/register lên React Hook Form + Zod
- Viết unit test cho `lib/auth.ts`, schemas, và cart store
