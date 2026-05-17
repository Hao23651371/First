# Kiến Trúc Hệ Thống — FreshFruit

## Tổng quan

FreshFruit là ứng dụng **monolith full-stack** chạy trên **Next.js App Router**. Frontend và backend API đều nằm trong cùng một codebase, triển khai trên một server Node.js.

---

## Diagram tổng thể

```mermaid
flowchart TD
    subgraph Client["Trình duyệt (Client)"]
        UI["React Components\n(RSC + Client Components)"]
        ZS["Zustand Store\n(Cart State)"]
        RQ["React Query\n(Data Cache)"]
    end

    subgraph Server["Next.js Server"]
        AR["App Router\n(Pages & Layouts)"]
        MW["proxy.ts\n(Middleware / Route Guard)"]

        subgraph API["API Routes /api/*"]
            AUTH_API["/api/auth/*\nXác thực"]
            PROD_API["/api/products\nSản phẩm"]
            ORD_API["/api/orders/*\nĐơn hàng"]
            ADM_API["/api/admin/*\nQuản trị"]
            OTHER_API["/api/contact\n/api/health"]
        end

        subgraph LIB["Core Libraries"]
            AUTH_LIB["lib/auth.ts\nJWT + Cookie"]
            DB_LIB["lib/db.ts\nDB Adapter"]
        end
    end

    subgraph Data["Data Layer"]
        MOCK["Mock DB\n(In-Memory)"]
        SQLSRV["SQL Server\n(Tùy chọn)"]
    end

    UI --> AR
    UI --> RQ
    ZS --> UI
    RQ --> API
    AR --> MW
    MW -->|"Kiểm tra auth_token"| AUTH_LIB
    API --> AUTH_LIB
    API --> DB_LIB
    DB_LIB --> MOCK
    DB_LIB -.->|"Khi cấu hình"| SQLSRV

    style Client fill:#dbeafe,stroke:#3b82f6
    style Server fill:#dcfce7,stroke:#22c55e
    style Data fill:#fef9c3,stroke:#eab308
```

---

## Diagram luồng xác thực

```mermaid
sequenceDiagram
    actor User as Người dùng
    participant Browser as Trình duyệt
    participant MW as proxy.ts
    participant API as /api/auth
    participant LIB as lib/auth.ts

    User->>Browser: Nhập email + password
    Browser->>API: POST /api/auth
    API->>LIB: verifyPassword(password, hash)
    LIB-->>API: OK
    API->>LIB: createToken(user)
    LIB-->>API: JWT (HMAC-SHA256)
    API-->>Browser: Set cookie auth_token (httpOnly)
    Browser->>MW: Request trang /admin
    MW->>LIB: verifyToken(cookie)
    LIB-->>MW: payload { id, role, ... }
    alt role = admin
        MW-->>Browser: Cho qua
    else role != admin
        MW-->>Browser: Redirect → /
    end
```

---

## Diagram luồng tạo đơn hàng

```mermaid
sequenceDiagram
    actor User as Người dùng
    participant Browser as Trình duyệt
    participant API as /api/orders
    participant DB as Mock DB

    User->>Browser: Nhấn "Đặt hàng"
    Browser->>API: POST /api/orders\n{ items, address, ... }
    API->>DB: Đọc giá & tồn kho từ products
    DB-->>API: productData[]
    API->>API: Tính totalAmount\n(server-side, không tin client)
    API->>DB: BEGIN TRANSACTION
    API->>DB: INSERT orders
    API->>DB: INSERT order_items (×n)
    API->>DB: UPDATE products SET stock-=qty
    API->>DB: COMMIT
    DB-->>API: orderId, orderCode
    API-->>Browser: 201 { data: order }
    Browser->>User: Chuyển trang /order-success
```

---

## Cấu trúc thư mục theo tầng

```
src/
├── app/                    ← Presentation Layer
│   ├── (user)/             ← Trang người dùng
│   ├── admin/              ← Trang quản trị
│   └── api/                ← API Layer (Route Handlers)
│
├── components/             ← UI Components
│   ├── ui/                 ← Atomic components (Button, Input...)
│   ├── app/                ← Layout (Header, Footer)
│   ├── user/               ← Feature components cho user
│   ├── admin/              ← Feature components cho admin
│   └── auth/               ← Auth forms
│
├── features/               ← Business Logic
│   ├── auth/               ← Login/Register logic
│   ├── cart/               ← Cart operations
│   └── orders/             ← Order management
│
├── services/               ← API Client Layer
│   ├── authService.ts      ← Gọi /api/auth/*
│   ├── productService.ts   ← Gọi /api/products
│   ├── orderService.ts     ← Gọi /api/orders/*
│   └── customerService.ts  ← Gọi /api/admin/customers
│
├── store/                  ← Client State
│   └── cartStore.ts        ← Zustand cart store
│
├── hooks/                  ← Custom Hooks
│   ├── useAuth.ts          ← Session management
│   ├── useProducts.ts      ← Product data fetching
│   └── useDebounce.ts      ← Search debounce
│
├── lib/                    ← Core Utilities
│   ├── auth.ts             ← JWT creation & verification
│   ├── db.ts               ← Database query adapter
│   └── schemas/            ← Zod validation schemas
│
├── data/                   ← Data Layer
│   ├── mockData.ts         ← Seed data (30 products, 12 users, 27 orders)
│   ├── mockDb.ts           ← In-memory DB adapter
│   └── blogArticles.ts     ← Static blog content
│
└── proxy.ts                ← Next.js Middleware (Route Guard)
```

---

## Bảo vệ route (proxy.ts)

```mermaid
flowchart LR
    REQ["HTTP Request"] --> MW["proxy.ts"]

    MW --> C1{Là route\nadmin?}
    C1 -->|Có| C2{Có\nauth_token?}
    C2 -->|Không| R1["Redirect\n/login?redirect=..."]
    C2 -->|Có| C3{Role\n= admin?}
    C3 -->|Không| R2["Redirect /\n(403 cho API)"]
    C3 -->|Có| PASS["Tiếp tục"]

    C1 -->|Không| C4{Là route\nuser bảo vệ?}
    C4 -->|Có| C5{Có\nauth_token?}
    C5 -->|Không| R1
    C5 -->|Có| PASS

    C4 -->|Không| C6{Là trang\nlogin/register?}
    C6 -->|Có| C7{Đã\nđăng nhập?}
    C7 -->|Admin| R3["Redirect /admin"]
    C7 -->|User| R4["Redirect /"]
    C7 -->|Không| PASS
    C6 -->|Không| PASS
```

**Các route được bảo vệ:**

| Pattern               | Yêu cầu                                 |
| --------------------- | --------------------------------------- |
| `/admin/:path*`       | Đăng nhập + role `admin`                |
| `/account/:path*`     | Đăng nhập                               |
| `/checkout/:path*`    | Đăng nhập                               |
| `/order-success`      | Đăng nhập                               |
| `/api/admin/:path*`   | Đăng nhập + role `admin` (JSON 401/403) |
| `/login`, `/register` | Chuyển hướng nếu đã đăng nhập           |

---

## Tech Stack theo tầng

| Tầng             | Công nghệ                           | Vai trò                                        |
| ---------------- | ----------------------------------- | ---------------------------------------------- |
| **Routing**      | Next.js App Router                  | File-based routing, layouts, server components |
| **UI**           | React 19 + Tailwind CSS 4           | Rendering, styling                             |
| **Form**         | React Hook Form + Zod               | Validation & form state                        |
| **Client State** | Zustand 5                           | Giỏ hàng (persist qua các page)                |
| **Server Cache** | TanStack React Query 5              | Caching & revalidation dữ liệu từ API          |
| **Auth**         | Custom JWT (HMAC-SHA256) + bcryptjs | Xác thực không phụ thuộc thư viện ngoài        |
| **Session**      | httpOnly Cookie                     | Bảo vệ khỏi XSS                                |
| **DB**           | Mock In-Memory / SQL Server         | Linh hoạt, không cần setup cho dev             |
| **Export**       | xlsx                                | Xuất báo cáo Excel                             |
| **Testing**      | Vitest + Testing Library            | Unit test                                      |
| **CI**           | GitHub Actions + Husky              | Lint, typecheck, test trước khi merge          |

---

## Quyết định kiến trúc quan trọng

### 1. JWT tự triển khai thay vì thư viện

Dùng `crypto.subtle` (Web Crypto API có sẵn trong Node 18+) để tạo HMAC-SHA256 — không phụ thuộc vào `jsonwebtoken` hay `jose`. Giảm bundle size và tránh lỗ hổng từ dependency.

### 2. Giá tính phía server

`POST /api/orders` không tin giá từ client. Server tự đọc `price` và `discountPercent` từ DB rồi tính `lineTotal`. Tránh tấn công giả mạo giá.

### 3. Mock DB làm default

Không cần cài SQL Server để chạy dự án. Mock adapter (`src/lib/db.ts`) có cùng interface với adapter SQL thật — chỉ cần swap implementation khi deploy production.

### 4. Soft delete thay vì hard delete

Cả `users` và `products` đều dùng `isActive = false`. Đảm bảo tính toàn vẹn lịch sử đơn hàng — đơn cũ vẫn tham chiếu được sản phẩm/user dù đã "xoá".
