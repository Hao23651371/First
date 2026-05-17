# Sprint 4 — Admin Dashboard, CRUD Sản phẩm & CI/CD

**Thời gian:** Tuần 7–8  
**Mục tiêu:** Hoàn thiện toàn bộ CRUD sản phẩm cho admin, kết nối dashboard với số liệu thật, và thiết lập CI tự động trên GitHub Actions.

---

## Mục tiêu sprint

- Hoàn thiện API admin cho sản phẩm: GET, POST, PUT, DELETE
- Thêm tính năng xoá mềm sản phẩm với kiểm tra đơn hàng đang xử lý
- Kết nối dashboard `/admin` với `GET /api/admin/orders` và `GET /api/admin/reports`
- Thêm API báo cáo với lọc theo khoảng ngày
- Xuất báo cáo Excel
- Chuẩn hoá Next.js metadata cho SEO
- Thiết lập GitHub Actions CI

---

## Công việc đã hoàn thành

### Admin — Quản lý sản phẩm

| Công việc                                                        | Trạng thái |
| ---------------------------------------------------------------- | ---------- |
| `GET /api/admin/products?list=true` — danh sách đầy đủ cho admin | ✅         |
| `GET /api/admin/products` — trả `nextProductId` (P031, P032...)  | ✅         |
| `GET /api/admin/products/:id` — chi tiết sản phẩm                | ✅         |
| `POST /api/admin/products` — thêm sản phẩm với validation Zod    | ✅         |
| `PUT /api/admin/products/:id` — cập nhật sản phẩm                | ✅         |
| `DELETE /api/admin/products/:id` — soft delete (isActive=false)  | ✅         |
| Kiểm tra đơn hàng đang xử lý trước khi xoá sản phẩm              | ✅         |
| UI trang inventory: table, search, thêm/sửa qua modal            | ✅         |

### Admin — Dashboard & Báo cáo

| Công việc                                                                                   | Trạng thái |
| ------------------------------------------------------------------------------------------- | ---------- |
| `GET /api/admin/orders` — tổng hợp orders + revenue + customer summaries                    | ✅         |
| `GET /api/admin/orders/recent` — 5 đơn hàng mới nhất                                        | ✅         |
| `GET /api/admin/reports` — báo cáo theo khoảng ngày                                         | ✅         |
| Response báo cáo gồm: summary, revenueSeries, statusBreakdown, topProducts, inventoryAlerts | ✅         |
| `GET /api/admin/reports/export` — xuất Excel dùng `xlsx`                                    | ✅         |
| Dashboard hiển thị: tổng doanh thu, số đơn, số khách, tồn kho thấp                          | ✅         |
| Biểu đồ doanh thu theo ngày                                                                 | ✅         |
| Danh sách top sản phẩm bán chạy                                                             | ✅         |

### Admin — Quản lý khách hàng

| Công việc                                                     | Trạng thái |
| ------------------------------------------------------------- | ---------- |
| `GET /api/admin/customers` — danh sách khách hàng + thống kê  | ✅         |
| `POST /api/admin/customers` — thêm khách hàng mới             | ✅         |
| `DELETE /api/admin/customers/:id` — soft delete khách hàng    | ✅         |
| `GET /api/admin/customers/:id/orders` — lịch sử đơn của khách | ✅         |

### SEO & Metadata

| Công việc                                            | Trạng thái |
| ---------------------------------------------------- | ---------- |
| `metadata` export cho trang chủ, sản phẩm, blog      | ✅         |
| Open Graph tags (og:title, og:description, og:image) | ✅         |
| Dynamic metadata cho trang chi tiết sản phẩm         | ✅         |

### CI/CD

| Công việc                                | Trạng thái |
| ---------------------------------------- | ---------- |
| Tạo `.github/workflows/ci.yml`           | ✅         |
| Job `lint` chạy ESLint trên pull request | ✅         |
| Job `typecheck` chạy `tsc --noEmit`      | ✅         |
| Job `test` chạy Vitest                   | ✅         |
| Tất cả jobs phải pass mới được merge     | ✅         |

---

## Kết quả đạt được

- Admin có thể quản lý toàn bộ sản phẩm, đơn hàng, khách hàng qua UI
- Dashboard hiển thị số liệu thực từ mock database
- Xuất báo cáo Excel hoạt động
- CI tự động block merge nếu lint/test/typecheck thất bại

---

## Metrics

| Chỉ số               | Giá trị                        |
| -------------------- | ------------------------------ |
| API admin hoàn thiện | 13 endpoints                   |
| CI pipeline          | 3 jobs (lint, typecheck, test) |
| Trang admin UI       | 5 trang                        |

---

## Vấn đề phát sinh & hướng xử lý

| Vấn đề                                     | Hướng xử lý                      |
| ------------------------------------------ | -------------------------------- |
| Chưa có SEO cho trang blog và admin        | → Hoàn thiện metadata ở Sprint 5 |
| Test coverage còn thấp — chỉ có unit tests | → Bổ sung test ở Sprint 5        |
| Chưa có `.env.example`                     | → Tạo ở Sprint 6                 |

---

## Việc chuyển sang Sprint 5

- Tối ưu SEO với metadata đầy đủ cho mọi trang
- Bổ sung test coverage
- Chuẩn bị tài liệu cho release
