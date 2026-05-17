# Sprint 6 — Hoàn thiện, CI/CD & Deliverables

**Thời gian:** Tuần 11–12  
**Mục tiêu:** Sprint cuối — hoàn thiện CI/CD, tạo đầy đủ deliverables theo yêu cầu, rà soát bảo mật, và đảm bảo project sẵn sàng nộp/deploy.

---

## Mục tiêu sprint

- Tạo `.env.example` đầy đủ
- Hoàn thiện `README.md` chuẩn với mọi mục yêu cầu
- Viết tài liệu `docs/` đầy đủ (ERD, API Spec, Architecture, Sprint Reports)
- Nâng cấp lint-staged để cover TypeScript, CSS, JSON
- Rà soát bảo mật auth flow và route protection
- Kiểm tra toàn bộ luồng người dùng end-to-end

---

## Công việc đã hoàn thành

### Deliverables

| Tài liệu                                                                   | Trạng thái |
| -------------------------------------------------------------------------- | ---------- |
| `README.md` — mô tả, tính năng, tech stack, setup, scripts, tài khoản demo | ✅         |
| `.env.example` — mẫu biến môi trường với chú thích                         | ✅         |
| `docs/ERD.md` — schema đầy đủ với mọi trường, kiểu dữ liệu, ràng buộc      | ✅         |
| `docs/API_SPEC.md` — spec chi tiết cho 28 endpoints                        | ✅         |
| `docs/ARCHITECTURE.md` — diagram kiến trúc, luồng auth, luồng đặt hàng     | ✅         |
| `docs/SPRINT_1.md` → `SPRINT_6.md` — báo cáo từng sprint                   | ✅         |

### CI/CD Hoàn thiện

| Công việc                                                                    | Trạng thái |
| ---------------------------------------------------------------------------- | ---------- |
| Nâng cấp `.husky/pre-commit` chạy lint-staged                                | ✅         |
| `lint-staged` config: TypeScript/TSX → ESLint + Prettier; JSON/MD → Prettier | ✅         |
| `npm run prepare` — tự động cài Husky khi `npm install`                      | ✅         |
| GitHub Actions CI: lint + typecheck + test jobs                              | ✅         |
| `npm run format:check` — check Prettier trong CI                             | ✅         |

### Rà soát bảo mật

| Hạng mục                                               | Kết quả |
| ------------------------------------------------------ | ------- |
| Cookie `auth_token` — httpOnly, secure, sameSite=lax   | ✅ Pass |
| Không có `AUTH_SECRET` hardcode trong code             | ✅ Pass |
| Tất cả `/api/admin/*` đều kiểm tra role admin          | ✅ Pass |
| Giá đơn hàng tính phía server, không tin client        | ✅ Pass |
| Password hash bằng bcryptjs (cost=10)                  | ✅ Pass |
| Soft delete thay vì hard delete — tránh orphan records | ✅ Pass |
| `.env.local` trong `.gitignore`                        | ✅ Pass |

### Kiểm tra End-to-End

| Luồng                                                    | Trạng thái |
| -------------------------------------------------------- | ---------- |
| Đăng ký tài khoản mới                                    | ✅         |
| Đăng nhập user thường                                    | ✅         |
| Duyệt sản phẩm → thêm giỏ → thanh toán → xem đơn         | ✅         |
| Huỷ đơn hàng (pending)                                   | ✅         |
| Đăng nhập admin → quản lý sản phẩm                       | ✅         |
| Admin: thêm/sửa/xoá sản phẩm                             | ✅         |
| Admin: xem dashboard, xem báo cáo, xuất Excel            | ✅         |
| Truy cập `/admin` khi chưa đăng nhập → redirect `/login` | ✅         |
| Truy cập `/admin` với user thường → redirect `/`         | ✅         |

---

## Tổng kết dự án

### Thống kê

| Hạng mục         | Số lượng                                           |
| ---------------- | -------------------------------------------------- |
| Trang (pages)    | 17 trang                                           |
| API endpoints    | 28 endpoints                                       |
| React components | 26 components                                      |
| Custom hooks     | 3 hooks                                            |
| Zustand stores   | 1 store (cart)                                     |
| Zod schemas      | 4 schemas                                          |
| Unit tests       | 25+ test cases                                     |
| Mock data        | 12 users, 30 sản phẩm, 27 đơn hàng, 90 order items |
| Tài liệu         | 12 files trong `docs/`                             |

### Tính năng nổi bật

1. **Auth bảo mật** — JWT tự triển khai HMAC-SHA256, httpOnly cookie, không phụ thuộc thư viện ngoài
2. **Giá tính server-side** — client không thể giả mạo giá khi đặt hàng
3. **Mock DB** — không cần cài database để chạy dev
4. **Soft delete** — không mất dữ liệu lịch sử
5. **Transaction-safe orders** — stock deduction và cancel restore đều atomic
6. **CI đầy đủ** — lint + typecheck + test chạy tự động trên mỗi PR

---

## Bài học rút ra

| Bài học                        | Chi tiết                                                                                                |
| ------------------------------ | ------------------------------------------------------------------------------------------------------- |
| Tính giá phía server từ đầu    | Việc tính giá phía client ban đầu tạo lỗ hổng bảo mật nghiêm trọng — nên thiết kế đúng ngay từ Sprint 1 |
| Cookie httpOnly > localStorage | localStorage dễ bị XSS đánh cắp token — httpOnly cookie là lựa chọn đúng cho web app                    |
| Mock DB giúp dev nhanh hơn     | Không cần setup database thật giúp onboarding và test nhanh hơn nhiều                                   |
| CI block sớm là đáng giá       | Phát hiện lỗi TypeScript và lint ngay khi push tiết kiệm thời gian debug sau này                        |

---

## Hướng phát triển tiếp theo (ngoài phạm vi)

- [ ] Tích hợp database thật (SQL Server / PostgreSQL)
- [ ] Upload ảnh sản phẩm thật qua Cloudinary
- [ ] Thanh toán online (VNPay, Momo)
- [ ] Thông báo đơn hàng qua email
- [ ] Phân trang cho danh sách sản phẩm và đơn hàng
- [ ] Rate limiting cho API auth
- [ ] E2E tests với Playwright
