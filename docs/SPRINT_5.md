# Sprint 5 — SEO, Tối ưu hoá & Mở rộng Test

**Thời gian:** Tuần 9–10  
**Mục tiêu:** Tối ưu SEO với metadata và Open Graph đầy đủ, nâng cao chất lượng test, và chuẩn bị checklist deploy.

---

## Mục tiêu sprint

- Bổ sung metadata và Open Graph cho tất cả trang công khai
- Tối ưu hiệu năng: image lazy loading, cache header cho API
- Mở rộng test suite với các edge cases
- Bổ sung `useDebounce` cho tìm kiếm sản phẩm
- Chuẩn bị tài liệu kỹ thuật và checklist deploy

---

## Công việc đã hoàn thành

### SEO & Metadata

| Công việc                                                | Trạng thái |
| -------------------------------------------------------- | ---------- |
| Metadata trang chủ: title, description, og:image         | ✅         |
| Metadata trang sản phẩm: dynamic title theo tên sản phẩm | ✅         |
| Metadata trang blog: dynamic title theo tiêu đề bài      | ✅         |
| Metadata trang khuyến mãi, liên hệ                       | ✅         |
| Open Graph: og:title, og:description, og:image, og:type  | ✅         |
| Canonical URL cho các trang quan trọng                   | ✅         |
| `robots` metadata — noindex cho trang admin              | ✅         |

### Tối ưu hiệu năng

| Công việc                                                              | Trạng thái |
| ---------------------------------------------------------------------- | ---------- |
| `GET /api/products` — thêm cache header `public, s-maxage=60`          | ✅         |
| Tất cả ảnh dùng `next/image` với `lazy` loading                        | ✅         |
| Thêm `useDebounce` hook (300ms) cho ô tìm kiếm sản phẩm                | ✅         |
| Cấu hình `next.config.ts` cho phép ảnh từ Cloudinary, Unsplash, Pexels | ✅         |

### Nâng cao Test

| Test file           | Nội dung mới                                                           | Trạng thái |
| ------------------- | ---------------------------------------------------------------------- | ---------- |
| `auth.test.ts`      | Thêm case: token hết hạn, token sai chữ ký, payload thiếu field        | ✅         |
| `cartStore.test.ts` | Thêm case: thêm sản phẩm đã có (tăng quantity), xoá item không tồn tại | ✅         |
| `schemas.test.ts`   | Thêm case: SĐT sai định dạng, email không hợp lệ, password quá ngắn    | ✅         |

### Health & Monitoring

| Công việc                                                        | Trạng thái |
| ---------------------------------------------------------------- | ---------- |
| `GET /api/health` — endpoint kiểm tra server                     | ✅         |
| `GET /api/users/me/purchased-products` — lịch sử sản phẩm đã mua | ✅         |

### Tài liệu kỹ thuật

| Tài liệu                                          | Trạng thái |
| ------------------------------------------------- | ---------- |
| `docs/SETUP.md` — hướng dẫn cài đặt local đầy đủ  | ✅         |
| `docs/PROXY.md` — tài liệu middleware route guard | ✅         |
| Checklist build/deploy (xem bên dưới)             | ✅         |

---

## Checklist trước khi deploy

- [ ] Thay `AUTH_SECRET` bằng chuỗi ngẫu nhiên >= 32 ký tự
- [ ] Set `NODE_ENV=production`
- [ ] Cấu hình database thật (SQL Server hoặc cloud DB)
- [ ] Bật HTTPS (cookie `secure: true` chỉ hoạt động qua HTTPS)
- [ ] Kiểm tra tất cả `NEXT_PUBLIC_*` biến môi trường
- [ ] Chạy `npm run build` — không có lỗi TypeScript
- [ ] Chạy `npm run test` — tất cả test pass
- [ ] Chạy `npm run lint` — không có warning
- [ ] Test tài khoản demo không có trong production

---

## Kết quả đạt được

- Điểm Lighthouse SEO cải thiện đáng kể nhờ metadata đầy đủ
- Tìm kiếm sản phẩm mượt hơn với debounce — giảm số lần gọi API
- Test suite đủ mạnh để bắt các edge cases phổ biến
- Tài liệu kỹ thuật sẵn sàng cho handover

---

## Metrics

| Chỉ số                   | Giá trị             |
| ------------------------ | ------------------- |
| Trang có metadata đầy đủ | 9/9 trang công khai |
| Test cases               | 25+                 |
| API response time (mock) | < 10ms              |

---

## Vấn đề phát sinh & hướng xử lý

| Vấn đề                                                | Hướng xử lý       |
| ----------------------------------------------------- | ----------------- |
| Chưa có `.env.example` cho người clone project        | → Tạo ở Sprint 6  |
| Husky hooks chưa có `commit-msg` để chuẩn hoá message | → Thêm ở Sprint 6 |

---

## Việc chuyển sang Sprint 6

- Tạo `.env.example` và README cuối
- Siết CI với lint-staged trên tất cả file types
- Rà soát bảo mật auth flow trước khi nộp
