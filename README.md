# 🍎 FreshFruit — Cửa hàng trái cây trực tuyến

Ứng dụng thương mại điện tử bán trái cây tươi được xây dựng bằng **Next.js 16**, **React 19**, **TypeScript**, và **Tailwind CSS 4**. Hỗ trợ đầy đủ tính năng cho cả khách hàng và quản trị viên.

---

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tính năng](#tính-năng)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
- [Cài đặt & Chạy dự án](#cài-đặt--chạy-dự-án)
- [Biến môi trường](#biến-môi-trường)
- [Tài khoản demo](#tài-khoản-demo)
- [Các trang & Route](#các-trang--route)
- [API Endpoints](#api-endpoints)
- [Kiến trúc xác thực](#kiến-trúc-xác-thực)
- [Cơ sở dữ liệu](#cơ-sở-dữ-liệu)
- [Testing](#testing)
- [Các lệnh hữu ích](#các-lệnh-hữu-ích)

---

## Giới thiệu

**FreshFruit** là một nền tảng thương mại điện tử hoàn chỉnh dành cho việc bán trái cây tươi. Dự án cung cấp giao diện mua sắm thân thiện cho khách hàng cùng bảng điều khiển quản trị mạnh mẽ cho admin, bao gồm quản lý sản phẩm, đơn hàng, khách hàng và báo cáo doanh thu.

---

## Tính năng

### Dành cho khách hàng

- Duyệt danh mục sản phẩm trái cây với tìm kiếm và lọc
- Trang chi tiết sản phẩm đầy đủ thông tin
- Đăng ký / Đăng nhập bảo mật
- Thêm vào giỏ hàng (lưu trạng thái với Zustand)
- Thanh toán với thông tin giao hàng và phương thức thanh toán
- Xem lịch sử đơn hàng và trạng thái đơn hàng
- Hủy đơn hàng
- Trang blog về trái cây
- Trang khuyến mãi
- Trang liên hệ
- Quản lý tài khoản cá nhân

### Dành cho quản trị viên

- Dashboard tổng quan: doanh thu, số đơn hàng, số khách hàng
- Quản lý sản phẩm: thêm, sửa, xóa, kiểm soát tồn kho
- Xem và xử lý đơn hàng khách hàng
- Quản lý thông tin và lịch sử mua hàng của khách
- Xuất báo cáo dạng file Excel
- Theo dõi đơn hàng gần đây và doanh thu theo ngày

---

## Công nghệ sử dụng

| Lớp                | Công nghệ                              |
| ------------------ | -------------------------------------- |
| Framework          | Next.js 16.2.1 (App Router)            |
| UI                 | React 19.2.4, Tailwind CSS 4           |
| Ngôn ngữ           | TypeScript 5.8                         |
| Quản lý trạng thái | Zustand 5.0.6                          |
| Form & Validation  | React Hook Form 7, Zod 4.4             |
| Data Fetching      | TanStack React Query 5                 |
| Bảo mật            | bcryptjs, JWT tùy chỉnh (HMAC-SHA256)  |
| Export             | xlsx 0.18.5                            |
| Test               | Vitest 4, Testing Library              |
| Code Quality       | ESLint 9, Prettier, Husky, lint-staged |
| Hình ảnh           | Cloudinary (tùy chọn)                  |

---

## Cấu trúc thư mục

```
my-project/
├── src/
│   ├── app/                    # Next.js App Router — pages & API routes
│   │   ├── (user)/             # Layout cho người dùng thường
│   │   │   ├── page.tsx        # Trang chủ
│   │   │   ├── products/       # Danh sách & chi tiết sản phẩm
│   │   │   ├── blog/           # Bài viết blog
│   │   │   ├── promotions/     # Trang khuyến mãi
│   │   │   ├── contact/        # Trang liên hệ
│   │   │   ├── checkout/       # Thanh toán
│   │   │   ├── cart/           # Giỏ hàng
│   │   │   └── account/        # Tài khoản người dùng
│   │   ├── admin/              # Layout & trang quản trị
│   │   │   ├── page.tsx        # Dashboard admin
│   │   │   ├── customers/      # Quản lý khách hàng
│   │   │   ├── inventory/      # Quản lý tồn kho
│   │   │   ├── orders/         # Quản lý đơn hàng
│   │   │   └── reports/        # Báo cáo
│   │   ├── login/              # Trang đăng nhập
│   │   ├── register/           # Trang đăng ký
│   │   └── api/                # API Routes
│   │       ├── auth/           # Xác thực (login, logout, register, me)
│   │       ├── products/       # API sản phẩm công khai
│   │       ├── orders/         # API đơn hàng người dùng
│   │       ├── admin/          # API quản trị (products, orders, customers, reports)
│   │       ├── contact/        # Form liên hệ
│   │       └── health/         # Health check
│   ├── components/             # Các React component tái sử dụng
│   │   ├── admin/              # Component cho trang admin
│   │   ├── user/               # Component cho người dùng
│   │   ├── ui/                 # Component UI chung (button, input, modal...)
│   │   ├── app/                # Component toàn app (header, footer...)
│   │   └── auth/               # Component xác thực
│   ├── data/                   # Dữ liệu mock & nội dung tĩnh
│   │   ├── mockData.ts         # Dữ liệu seed (~56KB)
│   │   ├── mockDb.ts           # In-memory database adapter
│   │   └── blogArticles.ts     # Dữ liệu bài viết blog
│   ├── features/               # Logic theo tính năng
│   │   ├── auth/               # Xử lý xác thực
│   │   ├── cart/               # Logic giỏ hàng
│   │   └── orders/             # Logic đơn hàng
│   ├── hooks/                  # Custom React hooks
│   │   ├── useAuth.ts          # Hook quản lý phiên đăng nhập
│   │   ├── useProducts.ts      # Hook lấy dữ liệu sản phẩm
│   │   └── useDebounce.ts      # Hook debounce cho tìm kiếm
│   ├── lib/                    # Thư viện & tiện ích cốt lõi
│   │   ├── auth.ts             # JWT & cookie helper
│   │   ├── db.ts               # Database query adapter
│   │   └── schemas/            # Zod validation schemas
│   ├── services/               # Lớp gọi API từ client
│   │   ├── authService.ts
│   │   ├── productService.ts
│   │   ├── orderService.ts
│   │   └── customerService.ts
│   ├── store/                  # Zustand stores
│   │   └── cartStore.ts        # Trạng thái giỏ hàng
│   ├── types/                  # TypeScript type definitions
│   ├── utils/                  # Hàm tiện ích
│   └── proxy.ts                # Middleware bảo vệ route
├── docs/                       # Tài liệu dự án
├── .github/                    # GitHub Actions workflows
├── .husky/                     # Git hooks
├── .env.example                # Mẫu biến môi trường
├── next.config.ts              # Cấu hình Next.js
├── tailwind.config.ts          # Cấu hình Tailwind CSS
├── tsconfig.json               # Cấu hình TypeScript
├── vitest.config.ts            # Cấu hình test
└── package.json
```

---

## Yêu cầu hệ thống

- **Node.js** >= 18.x
- **npm** >= 9.x (hoặc pnpm / yarn)

---

## Cài đặt & Chạy dự án

### 1. Clone repository

```bash
git clone <repository-url>
cd my-project
```

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Tạo file biến môi trường

```bash
cp .env.example .env.local
```

Sau đó chỉnh sửa `.env.local` theo hướng dẫn ở [phần Biến môi trường](#biến-môi-trường).

### 4. Khởi động server phát triển

```bash
npm run dev
```

Ứng dụng chạy tại [http://localhost:3000](http://localhost:3000)

### 5. Build production

```bash
npm run build
npm run start
```

---

## Biến môi trường

Tạo file `.env.local` ở thư mục gốc dựa trên `.env.example`:

```env
# URL ứng dụng
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Bảo mật — THAY ĐỔI trước khi deploy production
AUTH_SECRET=your-super-secret-jwt-key-change-in-production
SESSION_EXPIRE_SECONDS=86400

# Cơ sở dữ liệu SQL Server (tùy chọn — mặc định dùng mock data)
# SQLSERVER_HOST=localhost
# SQLSERVER_PORT=1433
# SQLSERVER_USER=sa
# SQLSERVER_PASSWORD=sapassword
# SQLSERVER_DATABASE=freshfruit

# Cloudinary — upload hình ảnh (tùy chọn)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your-upload-preset
```

> **Lưu ý:** Không commit file `.env.local` lên git. File này đã được thêm vào `.gitignore`.

---

## Tài khoản demo

Dự án có sẵn dữ liệu mock với các tài khoản test:

| Vai trò    | Email                    | Mật khẩu |
| ---------- | ------------------------ | -------- |
| Admin      | `admin@freshfruit.com`   | `2`      |
| Khách hàng | `nguyenvana@example.com` | `1`      |

---

## Các trang & Route

### Trang công khai

| Route            | Mô tả              |
| ---------------- | ------------------ |
| `/`              | Trang chủ          |
| `/products`      | Danh sách sản phẩm |
| `/products/[id]` | Chi tiết sản phẩm  |
| `/blog`          | Danh sách bài viết |
| `/blog/[id]`     | Chi tiết bài viết  |
| `/promotions`    | Trang khuyến mãi   |
| `/contact`       | Trang liên hệ      |
| `/login`         | Đăng nhập          |
| `/register`      | Đăng ký            |

### Trang yêu cầu đăng nhập (khách hàng)

| Route            | Mô tả             |
| ---------------- | ----------------- |
| `/cart`          | Giỏ hàng          |
| `/checkout`      | Thanh toán        |
| `/order-success` | Xác nhận đơn hàng |
| `/account`       | Tài khoản cá nhân |

### Trang quản trị (yêu cầu role admin)

| Route                | Mô tả                      |
| -------------------- | -------------------------- |
| `/admin`             | Dashboard tổng quan        |
| `/admin/inventory`   | Quản lý sản phẩm & tồn kho |
| `/admin/orders`      | Danh sách đơn hàng         |
| `/admin/orders/[id]` | Chi tiết đơn hàng          |
| `/admin/customers`   | Danh sách khách hàng       |
| `/admin/reports`     | Báo cáo doanh thu          |

---

## API Endpoints

### Xác thực

| Method | Endpoint             | Mô tả                       |
| ------ | -------------------- | --------------------------- |
| `POST` | `/api/auth`          | Đăng nhập                   |
| `GET`  | `/api/auth/me`       | Lấy thông tin user hiện tại |
| `POST` | `/api/auth/register` | Đăng ký tài khoản           |
| `POST` | `/api/auth/logout`   | Đăng xuất                   |

### Sản phẩm (công khai)

| Method | Endpoint             | Mô tả                  |
| ------ | -------------------- | ---------------------- |
| `GET`  | `/api/products`      | Lấy danh sách sản phẩm |
| `GET`  | `/api/products/[id]` | Chi tiết sản phẩm      |

### Đơn hàng (yêu cầu đăng nhập)

| Method | Endpoint                  | Mô tả                 |
| ------ | ------------------------- | --------------------- |
| `GET`  | `/api/orders`             | Lấy đơn hàng của user |
| `POST` | `/api/orders`             | Tạo đơn hàng mới      |
| `GET`  | `/api/orders/[id]`        | Chi tiết đơn hàng     |
| `POST` | `/api/orders/[id]/cancel` | Hủy đơn hàng          |

### Quản trị — Sản phẩm

| Method   | Endpoint                   | Mô tả                      |
| -------- | -------------------------- | -------------------------- |
| `GET`    | `/api/admin/products`      | Danh sách sản phẩm (admin) |
| `POST`   | `/api/admin/products`      | Thêm sản phẩm              |
| `PATCH`  | `/api/admin/products/[id]` | Cập nhật sản phẩm          |
| `DELETE` | `/api/admin/products/[id]` | Xóa sản phẩm               |

### Quản trị — Đơn hàng & Khách hàng

| Method | Endpoint                           | Mô tả                      |
| ------ | ---------------------------------- | -------------------------- |
| `GET`  | `/api/admin/orders`                | Tổng hợp đơn hàng          |
| `GET`  | `/api/admin/orders/recent`         | Đơn hàng gần đây           |
| `GET`  | `/api/admin/customers`             | Danh sách khách hàng       |
| `GET`  | `/api/admin/customers/[id]/orders` | Lịch sử mua hàng của khách |

### Quản trị — Báo cáo

| Method | Endpoint                    | Mô tả              |
| ------ | --------------------------- | ------------------ |
| `GET`  | `/api/admin/reports`        | Dữ liệu báo cáo    |
| `POST` | `/api/admin/reports/export` | Xuất báo cáo Excel |

### Khác

| Method | Endpoint       | Mô tả                      |
| ------ | -------------- | -------------------------- |
| `POST` | `/api/contact` | Gửi form liên hệ           |
| `GET`  | `/api/health`  | Kiểm tra trạng thái server |

---

## Kiến trúc xác thực

Dự án sử dụng **JWT tùy chỉnh với HMAC-SHA256** — không phụ thuộc vào thư viện JWT bên ngoài.

**Luồng đăng nhập:**

1. Người dùng gửi `email` + `password` đến `POST /api/auth`
2. Server kiểm tra mật khẩu với bcrypt
3. Tạo JWT chứa thông tin user, ký bằng `AUTH_SECRET`
4. Lưu token vào **httpOnly cookie** (`auth_token`) — không thể truy cập từ JavaScript
5. Role được lưu riêng trong cookie `user_role`

**Bảo vệ route (middleware `src/proxy.ts`):**

- `/admin/*` → yêu cầu đăng nhập + role `admin`
- `/account`, `/checkout`, `/order-success` → yêu cầu đăng nhập
- `/api/admin/*` → yêu cầu đăng nhập + role `admin`

**Cấu hình cookie:**

- `httpOnly: true` — bảo vệ khỏi XSS
- `secure: true` trong production — chỉ qua HTTPS
- `sameSite: lax` — bảo vệ khỏi CSRF
- `maxAge: 86400` — hết hạn sau 24 giờ

---

## Cơ sở dữ liệu

### Chế độ mặc định: Mock Database (In-Memory)

Dự án sử dụng hệ thống mock database trong bộ nhớ — **không cần cài đặt database** để chạy:

- `src/lib/db.ts` — Adapter định tuyến query
- `src/data/mockDb.ts` — Store in-memory
- `src/data/mockData.ts` — Dữ liệu seed (~56KB)

> Dữ liệu chỉ tồn tại trong phiên chạy server hiện tại. Khi restart server, dữ liệu reset về ban đầu.

### Chuyển sang SQL Server (tùy chọn)

Khi muốn dùng database thực, bỏ comment các biến `SQLSERVER_*` trong `.env.local` và triển khai logic kết nối trong `src/lib/db.ts`.

### Mô hình dữ liệu

| Bảng       | Các trường chính                                                                                               |
| ---------- | -------------------------------------------------------------------------------------------------------------- |
| Users      | id, email, password (bcrypt), fullName, phone, address, role, isActive                                         |
| Products   | productId, name, description, price, image, stock, category, unit, discountPercent, isBestSeller, isNewArrival |
| Orders     | orderId, orderCode, customerId, orderDate, orderStatus, totalAmount, paymentMethod, shippingMethod             |
| OrderItems | orderItemId, orderId, productId, quantity, unitPrice, discount, lineTotal                                      |

---

## Testing

Dự án dùng **Vitest** với **Testing Library** và môi trường **jsdom**.

```bash
# Chạy toàn bộ test một lần
npm run test

# Chạy test ở chế độ watch
npm run test:watch
```

---

## Các lệnh hữu ích

```bash
# Phát triển
npm run dev          # Khởi động dev server (tự mở browser)
npm run dev:next     # Khởi động dev server Next.js thuần

# Build & Production
npm run build        # Build ứng dụng
npm run start        # Chạy bản production

# Kiểm tra code
npm run lint         # Chạy ESLint
npm run typecheck    # Kiểm tra TypeScript
npm run format       # Format code với Prettier

# Testing
npm run test         # Chạy test
npm run test:watch   # Watch mode
```

---

## Đóng góp

1. Fork repository
2. Tạo branch mới: `git checkout -b feature/ten-tinh-nang`
3. Commit thay đổi: `git commit -m "feat: mô tả thay đổi"`
4. Push branch: `git push origin feature/ten-tinh-nang`
5. Tạo Pull Request về nhánh `develop2`

> Pre-commit hooks sẽ tự động chạy lint và format trước mỗi commit (qua Husky + lint-staged).

---

## Giấy phép

Dự án này được xây dựng phục vụ mục đích học tập và phát triển kỹ năng lập trình React / Next.js.
