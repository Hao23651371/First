# Sprint 3 — Data Fetching, Form Validation & Testing

**Thời gian:** Tuần 5–6  
**Mục tiêu:** Chuẩn hoá cách lấy dữ liệu với React Query, nâng cấp form validation với React Hook Form + Zod, và thiết lập bộ unit test đầu tiên.

---

## Mục tiêu sprint

- Tách toàn bộ data fetching ra khỏi component sang React Query
- Nâng form đăng nhập và đăng ký lên React Hook Form + Zod
- Chuẩn hoá Zod schemas cho tất cả input validation
- Thiết lập Vitest + Testing Library
- Viết test cho auth, schemas, và cart store

---

## Công việc đã hoàn thành

### React Query Integration

| Công việc                                                         | Trạng thái |
| ----------------------------------------------------------------- | ---------- |
| Cài đặt và cấu hình `@tanstack/react-query` v5                    | ✅         |
| Tạo `QueryClientProvider` trong root layout                       | ✅         |
| Chuyển `useProducts` sang React Query với cache tự động           | ✅         |
| Chuyển `useAuth` sang React Query cho `/api/auth/me`              | ✅         |
| Tạo `services/productService.ts` — tách API call ra service layer | ✅         |
| Tạo `services/orderService.ts` — CRUD đơn hàng                    | ✅         |
| Tạo `services/authService.ts` — login, logout, register, me       | ✅         |
| Tạo `services/customerService.ts` — quản lý khách hàng admin      | ✅         |
| Cấu hình `staleTime` phù hợp cho từng query                       | ✅         |

### Form Validation

| Công việc                                                               | Trạng thái |
| ----------------------------------------------------------------------- | ---------- |
| Cài đặt `react-hook-form` v7 + `@hookform/resolvers` + `zod` v4         | ✅         |
| Tạo schema Zod cho form đăng nhập                                       | ✅         |
| Tạo schema Zod cho form đăng ký (phone validation, password min length) | ✅         |
| Tạo schema Zod cho form checkout (địa chỉ, SĐT)                         | ✅         |
| Tạo schema Zod cho form thêm/sửa sản phẩm (admin)                       | ✅         |
| Hiển thị lỗi validation inline dưới từng field                          | ✅         |
| Disable submit button khi form đang submit                              | ✅         |

### Testing Setup

| Công việc                                                                  | Trạng thái |
| -------------------------------------------------------------------------- | ---------- |
| Cài đặt Vitest v4 + `@testing-library/react` + `@testing-library/jest-dom` | ✅         |
| Cấu hình `vitest.config.ts` với env jsdom và alias `@/`                    | ✅         |
| Tạo `src/test/setup.ts` với jest-dom matchers                              | ✅         |

### Unit Tests

| Test file           | Nội dung                                        | Trạng thái |
| ------------------- | ----------------------------------------------- | ---------- |
| `auth.test.ts`      | `createToken`, `verifyToken`, payload structure | ✅         |
| `schemas.test.ts`   | Login/register schema validation cases          | ✅         |
| `cartStore.test.ts` | Add, remove, update, clear cart operations      | ✅         |

---

## Kết quả đạt được

- Tất cả dữ liệu từ API được cache tự động — không gọi lại khi navigate giữa các trang
- Form đăng nhập và đăng ký có validation real-time với thông báo lỗi rõ ràng
- 15+ unit tests pass cho các module lõi
- Cấu trúc service layer rõ ràng — component không gọi `fetch` trực tiếp

---

## Metrics

| Chỉ số                     | Giá trị |
| -------------------------- | ------- |
| Số test cases              | 15+     |
| Test pass rate             | 100%    |
| Schema validation coverage | 4 forms |
| Services tạo mới           | 4       |

---

## Vấn đề phát sinh & hướng xử lý

| Vấn đề                                               | Hướng xử lý                      |
| ---------------------------------------------------- | -------------------------------- |
| Admin CRUD sản phẩm chưa đầy đủ (thiếu edit, delete) | → Hoàn thiện ở Sprint 4          |
| Dashboard admin chưa hiển thị số liệu thật           | → Kết nối API thật ở Sprint 4    |
| Chưa có CI tự động                                   | → Thêm GitHub Actions ở Sprint 4 |

---

## Việc chuyển sang Sprint 4

- Hoàn thiện CRUD sản phẩm cho admin (PUT, DELETE với kiểm tra đơn hàng)
- Kết nối dashboard với API reports thật
- Thiết lập GitHub Actions CI chạy lint + typecheck + test
