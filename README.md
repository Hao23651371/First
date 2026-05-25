# 🍎 FreshFruit — Cửa hàng trái cây trực tuyến

Ứng dụng thương mại điện tử bán trái cây tươi được xây dựng bằng **Next.js 16**, **React 19**, **TypeScript**, và **Tailwind CSS 4**. Hỗ trợ đầy đủ tính năng cho cả khách hàng và quản trị viên.

---

## Mục lục

- [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
- [Hướng dẫn chạy dự án (quan trọng)](#hướng-dẫn-chạy-dự-án-quan-trọng)
- [Tài khoản demo](#tài-khoản-demo)
- [Giới thiệu](#giới-thiệu)
- [Tính năng](#tính-năng)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Các trang & Route](#các-trang--route)
- [API Endpoints](#api-endpoints)
- [Kiến trúc xác thực](#kiến-trúc-xác-thực)
- [Cơ sở dữ liệu](#cơ-sở-dữ-liệu)
- [Testing](#testing)
- [Các lệnh hữu ích](#các-lệnh-hữu-ích)

---

## Yêu cầu hệ thống

| Phần mềm    | Phiên bản tối thiểu | Ghi chú                                  |
| ----------- | ------------------- | ---------------------------------------- |
| **Node.js** | >= 18.x             | [Tải tại nodejs.org](https://nodejs.org) |
| **npm**     | >= 9.x              | Đi kèm với Node.js                       |
| **MongoDB** | ❌ Không cần cài    | Dùng MongoDB Atlas (cloud)               |

> ✅ **Không cần cài MongoDB, SQL Server hay bất kỳ database nào trên máy.** Dữ liệu đã được lưu sẵn trên MongoDB Atlas (cloud).

---

## Hướng dẫn chạy dự án (quan trọng)

> Làm đúng theo thứ tự các bước dưới đây. Chỉ cần **3 bước** là chạy được.

### Bước 1 — Lấy source code

**Nếu clone từ GitHub:**

```bash
git clone <repository-url>
cd my-project
```

**Nếu giải nén file .zip:**

```
Giải nén → vào thư mục my-project
```

---

### Bước 2 — Tạo file `.env.local`

Tạo file tên **`.env.local`** ở thư mục gốc của dự án (cùng cấp với `package.json`).

**Copy toàn bộ nội dung dưới đây vào file đó:**

```env
NEXT_PUBLIC_MOCK_API_URL=https://69df1ee7d6de26e119289468.mockapi.io/api/v1

# AI Chat - Google Gemini
GEMINI_API_KEY=AIzaSyCykeZBb6lWyZAVkSDBPsucczaktp0ACd4

# MongoDB Atlas — kết nối trực tiếp (không qua SRV để tránh lỗi DNS)
MONGODB_URI=mongodb://thehao:thehao01@cluster0-shard-00-00.o8olz.mongodb.net:27017,cluster0-shard-00-01.o8olz.mongodb.net:27017,cluster0-shard-00-02.o8olz.mongodb.net:27017/freshfruit?authSource=admin&replicaSet=atlas-dm9h7u-shard-0&tls=true&retryWrites=true&w=majority

# VNPay (bỏ qua nếu không test thanh toán)
VNPAY_TMN_CODE=YOUR_TMN_CODE
VNPAY_HASH_SECRET=YOUR_HASH_SECRET
VNPAY_RETURN_URL=http://localhost:3000/api/payment/vnpay/return
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

> ⚠️ **Lưu ý quan trọng về `MONGODB_URI`:**
>
> - Dùng **direct URI** (không phải `mongodb+srv://`) vì một số DNS của nhà mạng Việt Nam không hỗ trợ SRV record, dẫn đến lỗi `ECONNREFUSED`.
> - Nếu bạn gặp lỗi kết nối MongoDB, xem mục [Xử lý lỗi kết nối Atlas](#xử-lý-lỗi-kết-nối-atlas) bên dưới.

---

### Bước 3 — Cài dependencies và chạy

```bash
npm install
npm run dev
```

Mở trình duyệt tại: **[http://localhost:3000](http://localhost:3000)**

---

### Xử lý lỗi kết nối Atlas

Nếu trang web báo **"Lỗi khi tải sản phẩm"** hoặc terminal báo `ECONNREFUSED`, thử các cách sau theo thứ tự:

#### Cách 1 — Đổi DNS sang Google DNS (khuyên dùng)

1. Vào **Control Panel → Network and Internet → Network Connections**
2. Chuột phải vào WiFi/Ethernet đang dùng → **Properties**
3. Chọn **Internet Protocol Version 4 (TCP/IPv4)** → **Properties**
4. Chọn **"Use the following DNS server addresses"**, điền:
   - Preferred DNS: `8.8.8.8`
   - Alternate DNS: `8.8.4.4`
5. Bấm **OK** → khởi động lại terminal → chạy lại `npm run dev`

#### Cách 2 — Kiểm tra IP whitelist trên Atlas

1. Đăng nhập [cloud.mongodb.com](https://cloud.mongodb.com)
2. Vào **Network Access** → **Add IP Address**
3. Chọn **"Allow Access from Anywhere"** (`0.0.0.0/0`) → **Confirm**
4. Chạy lại `npm run dev`

> Nếu vẫn lỗi sau cả 2 cách, liên hệ chủ dự án để được cấp thêm URI dự phòng.

---

## Tài khoản demo

Dữ liệu đã có sẵn trên Atlas với các tài khoản sau:

| Vai trò        | Email                    | Mật khẩu   | Quyền truy cập     |
| -------------- | ------------------------ | ---------- | ------------------ |
| **Admin**      | `admin@freshfruit.com`   | `admin123` | Toàn bộ hệ thống   |
| **Khách hàng** | `nguyenvana@example.com` | `user123`  | Mua hàng, đơn hàng |

---

### Chi tiết tài khoản demo

Dưới đây là chi tiết JSON cho hai tài khoản demo (dùng để seed hoặc kiểm tra):

```json
{
  "_id": "6a1425c0f2d78b18e0ba0b77",
  "id": "U001",
  "email": "admin@freshfruit.com",
  "password": "admin123",
  "fullName": "Admin FreshFruit",
  "phone": "0123456789",
  "address": "1 Admin St",
  "city": "Hanoi",
  "district": "Hoan Kiem",
  "ward": "",
  "role": "admin",
  "isActive": true,
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2026-05-25T11:52:51.091Z",
  "__v": 0,
  "avatar": "https://res.cloudinary.com/dxk6xlsre/image/upload/v1779709967/olj9bztn…"
}
```

```json
{
  "_id": "6a1425c0f2d78b18e0ba0b78",
  "id": "U002",
  "email": "nguyenvana@example.com",
  "password": "user123",
  "fullName": "Nguyen Van A",
  "phone": "0987654321",
  "address": "123 Le Loi",
  "city": "Ho Chi Minh",
  "district": "District 1",
  "ward": "Ward 1",
  "role": "customer",
  "isActive": true,
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-01-01T00:00:00.000Z",
  "__v": 0
}
```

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
| Cơ sở dữ liệu      | MongoDB Atlas (cloud) + Mongoose       |
| Bảo mật            | bcryptjs, JWT tùy chỉnh (HMAC-SHA256)  |
| Export             | xlsx 0.18.5                            |
| Test               | Vitest 4, Testing Library              |
| Code Quality       | ESLint 9, Prettier, Husky, lint-staged |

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
│   ├── lib/                    # Thư viện & tiện ích cốt lõi
│   │   ├── auth.ts             # JWT & cookie helper
│   │   ├── db.ts               # MongoDB query adapter
│   │   ├── mongodb.ts          # Kết nối Mongoose
│   │   └── models/             # Mongoose models (User, Product, Order)
│   ├── services/               # Lớp gọi API từ client
│   ├── store/                  # Zustand stores (giỏ hàng)
│   ├── types/                  # TypeScript type definitions
│   ├── hooks/                  # Custom React hooks
│   ├── utils/                  # Hàm tiện ích
│   └── proxy.ts                # Middleware bảo vệ route
├── .env.local                  # Biến môi trường (TỰ TẠO — xem hướng dẫn)
├── .env.example                # Mẫu biến môi trường
├── next.config.ts              # Cấu hình Next.js
├── tailwind.config.ts          # Cấu hình Tailwind CSS
├── tsconfig.json               # Cấu hình TypeScript
└── package.json
```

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

### MongoDB Atlas (Cloud)

Dự án dùng **MongoDB Atlas** — dữ liệu lưu trên cloud, **không cần cài database trên máy**.

| Collection | Số bản ghi | Mô tả                |
| ---------- | ---------- | -------------------- |
| `products` | 30         | Sản phẩm trái cây    |
| `orders`   | 28         | Đơn hàng mẫu         |
| `users`    | 12         | Tài khoản người dùng |

### Lý do dùng Direct URI thay vì SRV

```
# ❌ Không dùng (lỗi ECONNREFUSED trên một số DNS của Việt Nam)
mongodb+srv://thehao:...@cluster0.o8olz.mongodb.net/freshfruit

# ✅ Dùng cái này (kết nối trực tiếp, ổn định hơn)
mongodb://thehao:...@cluster0-shard-00-00.o8olz.mongodb.net:27017,...
```

### Mô hình dữ liệu

| Collection | Các trường chính                                                                                               |
| ---------- | -------------------------------------------------------------------------------------------------------------- |
| `users`    | id, email, password (bcrypt), fullName, phone, address, role, isActive                                         |
| `products` | productId, productName, description, price, stock, origin, weight, imageUrl, status, discountPercent, isActive |
| `orders`   | orderId, orderCode, customerId, orderDate, orderStatus, totalAmount, paymentMethod, items\[\]                  |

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
npm run dev          # Khởi động dev server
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
