# Fresh Fruit

Fresh Fruit là web app bán trái cây xây bằng Next.js App Router + TypeScript, có API routes, xác thực cookie ký số, trang người dùng và dashboard quản trị.

## Tính Năng Chính

- Đăng ký, đăng nhập, đăng xuất bằng cookie xác thực ký số.
- Phân quyền `admin` / `user`.
- Quản lý sản phẩm, đơn hàng, khách hàng và tồn kho.
- Trang chủ, danh sách sản phẩm, blog, giỏ hàng, thanh toán và trang tài khoản.
- Dashboard quản trị với số liệu đơn hàng, doanh thu và khách hàng.

## Tech Stack

- Next.js 16, React 19, TypeScript
- Zustand cho global state
- React Query cho data fetching
- React Hook Form + Zod cho form validation
- SQL Server qua `mssql`
- ESLint, Prettier, Husky cho kiểm tra code

## Cấu Trúc Thư Mục

- `src/app`: routing, layouts, API routes, auth, dashboard, sản phẩm
- `src/components`: UI dùng chung và component theo domain
- `src/features`: logic theo tính năng
- `src/hooks`, `src/lib`, `src/store`, `src/types`, `src/utils`: helper, state và kiểu dữ liệu
- `docs`: ERD, API spec, kiến trúc, báo cáo sprint

## Testing

- `npm run test` chạy Vitest cho auth helpers, auth routes, schemas và store logic.
- `npm run typecheck` kiểm tra kiểu TypeScript.

## Tài Khoản Demo

- Admin: `admin@freshfruit.com` / `2`
- User: `nguyenvana@example.com` / `1`

## Lệnh Chạy

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
```

## Thiết Lập Môi Trường

- Tạo `.env.local` từ `.env.example`.
- Cấu hình SQL Server và `AUTH_SECRET` trước khi chạy login/order.

## Quy Trình Code

- Pre-commit hook chạy `lint-staged`, `npm run test` và `npm run typecheck`.

## Tài Liệu

- [API Spec](docs/API_SPEC.md)
- [Kiến trúc](docs/ARCHITECTURE.md)
- [Sprint 1](docs/SPRINT_1.md)
