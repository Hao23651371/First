# API Specification — FreshFruit

## Quy ước chung

- **Base URL:** `http://localhost:3000/api` (development)
- **Content-Type:** `application/json`
- **Xác thực:** Cookie `auth_token` (httpOnly) được set tự động khi đăng nhập. Không cần gửi header `Authorization` thủ công.
- **Format lỗi:** Mọi lỗi đều trả về:
  ```json
  { "message": "Mô tả lỗi" }
  ```
- **Ký hiệu:**
  - `[AUTH]` — yêu cầu đăng nhập
  - `[ADMIN]` — yêu cầu role `admin`

---

## Mục lục

1. [Xác thực (Auth)](#1-xác-thực-auth)
2. [Sản phẩm (Products)](#2-sản-phẩm-products)
3. [Đơn hàng người dùng (Orders)](#3-đơn-hàng-người-dùng-orders)
4. [Admin — Sản phẩm](#4-admin--sản-phẩm)
5. [Admin — Đơn hàng](#5-admin--đơn-hàng)
6. [Admin — Khách hàng](#6-admin--khách-hàng)
7. [Admin — Báo cáo](#7-admin--báo-cáo)
8. [Khác](#8-khác)

---

## 1. Xác thực (Auth)

### POST `/api/auth` — Đăng nhập

**Request Body:**

```json
{
  "email": "admin@freshfruit.com",
  "password": "2"
}
```

**Response `200 OK`:**

```json
{
  "message": "Dang nhap thanh cong",
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": "U001",
    "name": "Admin FreshFruit",
    "role": "admin",
    "email": "admin@freshfruit.com",
    "phone": "0123456789",
    "address": "1 Admin St",
    "city": "Hà Nội",
    "district": "Hoàn Kiếm",
    "ward": ""
  }
}
```

**Cookies được set:** `auth_token` (httpOnly), `user_role`

| Status | Trường hợp                |
| ------ | ------------------------- |
| `400`  | Thiếu email hoặc password |
| `401`  | Sai thông tin đăng nhập   |
| `500`  | Lỗi server                |

---

### POST `/api/auth/register` — Đăng ký

**Request Body:**

```json
{
  "fullName": "Nguyen Van A",
  "phone": "0987654321",
  "email": "user@example.com",
  "password": "abc123",
  "confirmPassword": "abc123"
}
```

| Trường            | Kiểu   | Ràng buộc                    |
| ----------------- | ------ | ---------------------------- |
| `fullName`        | string | bắt buộc                     |
| `phone`           | string | 10 chữ số, bắt đầu `0`       |
| `email`           | string | đúng định dạng email         |
| `password`        | string | >= 6 ký tự, chỉ chữ và số    |
| `confirmPassword` | string | tùy chọn, phải khớp password |

**Response `201 Created`:**

```json
{
  "message": "Dang ky thanh cong",
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": "U013",
    "name": "Nguyen Van A",
    "role": "user",
    "email": "user@example.com",
    "phone": "0987654321"
  }
}
```

| Status | Trường hợp          |
| ------ | ------------------- |
| `400`  | Validation thất bại |
| `409`  | Email đã tồn tại    |
| `500`  | Lỗi server          |

---

### GET `/api/auth/me` — Lấy thông tin user hiện tại `[AUTH]`

**Response `200 OK`:**

```json
{
  "user": {
    "id": "U002",
    "name": "Nguyen Van A",
    "role": "user",
    "email": "nguyenvana@example.com",
    "phone": "0987654321",
    "address": "123 Lê Lợi",
    "city": "TP. Hồ Chí Minh",
    "district": "Quận 1",
    "ward": "Phường Bến Nghé"
  }
}
```

| Status | Trường hợp                        |
| ------ | --------------------------------- |
| `401`  | Chưa đăng nhập hoặc token hết hạn |

---

### POST `/api/auth/logout` — Đăng xuất

**Response `200 OK`:**

```json
{ "message": "Dang xuat thanh cong" }
```

> Xóa các cookies: `auth_token`, `user_role`, `demo_token`, `demo_role`

---

## 2. Sản phẩm (Products)

### GET `/api/products` — Danh sách sản phẩm công khai

**Auth:** Không yêu cầu | **Cache:** `public, s-maxage=60`

**Response `200 OK`:**

```json
{
  "data": [
    {
      "id": "P001",
      "name": "Táo đỏ New Zealand",
      "description": "Táo đỏ giòn ngọt nhập khẩu từ New Zealand...",
      "price": 45000,
      "origin": "New Zealand",
      "imageUrl": "https://...",
      "image": "https://...",
      "unit": "1kg",
      "supplier": "New Zealand",
      "category": "sale",
      "stock": 120,
      "discountPercent": 10,
      "isOnSale": true,
      "isBestSeller": false,
      "isNewArrival": false,
      "isOrganic": false
    }
  ]
}
```

> Chỉ trả về sản phẩm có `isActive = true`.

---

## 3. Đơn hàng người dùng (Orders)

### GET `/api/orders` — Danh sách đơn hàng `[AUTH]`

**Query params (tùy chọn):**

- `code` — lọc theo mã đơn (VD: `ORD000001`)
- `id` — lọc theo orderId số

**Response `200 OK`:**

```json
{
  "data": [
    {
      "code": "ORD000001",
      "orderIdNumeric": 1,
      "id": "1",
      "userId": "U002",
      "createdAt": "2026-05-01T08:00:00.000Z",
      "status": "completed",
      "total": 180000,
      "paymentMethod": "COD",
      "paymentStatus": "paid",
      "fullName": "Nguyen Van A",
      "phone": "0987654321",
      "address": "123 Lê Lợi, Quận 1, TP.HCM",
      "note": "Giao trong ngày",
      "items": [
        {
          "id": 1,
          "orderId": 1,
          "productId": "P001",
          "quantity": 2,
          "unitPrice": 45000,
          "discount": 0,
          "lineTotal": 90000,
          "productName": "Táo đỏ New Zealand",
          "image": "https://..."
        }
      ]
    }
  ]
}
```

| Status | Trường hợp                      |
| ------ | ------------------------------- |
| `401`  | Chưa đăng nhập                  |
| `403`  | Cố xem đơn của người dùng khác  |
| `404`  | Không tìm thấy đơn (khi filter) |

---

### GET `/api/orders/:id` — Chi tiết đơn hàng `[AUTH]`

**URL param:** `id` = mã đơn (`ORD000001`) hoặc orderId số (`1`)

**Response `200 OK`:** Cấu trúc giống một phần tử trong danh sách ở trên.

---

### POST `/api/orders` — Tạo đơn hàng `[AUTH]`

**Request Body:**

```json
{
  "fullName": "Nguyen Van A",
  "phone": "0987654321",
  "address": "123 Lê Lợi, Quận 1, TP.HCM",
  "note": "Giao buổi sáng",
  "paymentMethod": "COD",
  "paymentStatus": "unpaid",
  "shippingMethod": "standard",
  "items": [
    { "productId": "P001", "quantity": 2 },
    { "productId": "P005", "quantity": 1 }
  ]
}
```

| Trường           | Bắt buộc          | Mặc định     |
| ---------------- | ----------------- | ------------ |
| `fullName`       | ✅                | —            |
| `phone`          | ✅                | —            |
| `address`        | ✅                | —            |
| `items`          | ✅ (>= 1 phần tử) | —            |
| `paymentMethod`  | ❌                | `"COD"`      |
| `paymentStatus`  | ❌                | `"unpaid"`   |
| `shippingMethod` | ❌                | `"standard"` |
| `note`           | ❌                | `null`       |

**Response `201 Created`:**

```json
{
  "data": {
    "code": "ORD000028",
    "id": "28",
    "userId": "U002",
    "createdAt": "2026-05-17T10:00:00.000Z",
    "status": "pending",
    "total": 135000,
    "items": [...]
  }
}
```

**Logic server:**

1. Kiểm tra tất cả `productId` tồn tại và `isActive = true`
2. Kiểm tra tồn kho đủ cho từng sản phẩm
3. Tính giá và discount từ bảng `products` (không tin client)
4. Tạo `order` + `order_items` trong transaction
5. Trừ `stock` ngay trong cùng transaction

| Status | Trường hợp                     |
| ------ | ------------------------------ |
| `400`  | Validation thất bại / hết hàng |
| `401`  | Chưa đăng nhập                 |
| `500`  | Lỗi server/transaction         |

---

### POST `/api/orders/:id/cancel` — Huỷ đơn hàng `[AUTH]`

**URL param:** `id` = mã đơn hoặc orderId số

**Response `200 OK`:**

```json
{
  "data": {
    "code": "ORD000028",
    "id": "28",
    "status": "cancelled"
  },
  "message": "Order cancelled",
  "matched": "ORD000028"
}
```

**Logic server:**

- Chỉ được huỷ khi `orderStatus = "pending"`
- Cộng lại stock cho tất cả order_items trong transaction
- Chỉ chủ sở hữu hoặc admin mới huỷ được

| Status | Trường hợp                       |
| ------ | -------------------------------- |
| `400`  | Đơn không ở trạng thái `pending` |
| `401`  | Chưa đăng nhập                   |
| `403`  | Không phải chủ đơn               |
| `404`  | Không tìm thấy đơn               |

---

### PATCH `/api/orders/:id` — Admin cập nhật trạng thái `[ADMIN]`

**Request Body (tất cả tùy chọn):**

```json
{
  "orderStatus": "confirmed",
  "paymentStatus": "paid",
  "note": "Đã xác nhận"
}
```

**Response `200 OK`:** Đối tượng đơn hàng đã cập nhật.

---

## 4. Admin — Sản phẩm

### GET `/api/admin/products` `[ADMIN]`

**Query params:**

- `list=true` — trả về danh sách đầy đủ sản phẩm
- _(không có param)_ — trả về ID tiếp theo để tạo mới

**Response với `list=true` — `200 OK`:**

```json
{
  "data": [
    {
      "productId": "P001",
      "productName": "Táo đỏ New Zealand",
      "description": "...",
      "price": 45000,
      "stock": 120,
      "origin": "New Zealand",
      "weight": "1kg",
      "imageUrl": "https://...",
      "status": "Sale",
      "discountPercent": 10,
      "isActive": true,
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  ]
}
```

**Response không có param — `200 OK`:**

```json
{ "nextProductId": "P031" }
```

---

### GET `/api/admin/products/:id` `[ADMIN]`

**Response `200 OK`:**

```json
{
  "product": {
    "productId": "P001",
    "productName": "Táo đỏ New Zealand",
    "price": 45000,
    "stock": 120,
    ...
  }
}
```

---

### POST `/api/admin/products` — Thêm sản phẩm `[ADMIN]`

**Request Body:**

```json
{
  "productId": "P031",
  "productName": "Xoài cát Hoà Lộc",
  "description": "Xoài cát ngọt thơm miền Tây",
  "price": 55000,
  "stock": 80,
  "origin": "Việt Nam",
  "weight": "1kg",
  "imageUrl": "https://...",
  "status": "New",
  "discountPercent": 0
}
```

| Trường             | Bắt buộc |
| ------------------ | -------- |
| `productId`        | ✅       |
| `productName`      | ✅       |
| `price`            | ✅       |
| `imageUrl`         | ✅       |
| các trường còn lại | ❌       |

**Response `201 Created`:**

```json
{
  "message": "Thêm sản phẩm thành công",
  "productId": "P031"
}
```

---

### PUT `/api/admin/products/:id` — Cập nhật sản phẩm `[ADMIN]`

**Request Body:** Tương tự POST, tất cả trường đều tùy chọn.

**Response `200 OK`:**

```json
{
  "message": "Cập nhật sản phẩm thành công",
  "productId": "P001"
}
```

---

### DELETE `/api/admin/products/:id` — Ẩn sản phẩm `[ADMIN]`

> Soft delete — chỉ set `isActive = false`, không xoá khỏi DB.

**Response `200 OK`:**

```json
{
  "message": "Sản phẩm đã được xóa thành công",
  "productId": "P001",
  "status": "inactive"
}
```

| Status        | Trường hợp                             |
| ------------- | -------------------------------------- |
| `400`         | Sản phẩm còn trong đơn hàng đang xử lý |
| `401` / `403` | Không có quyền admin                   |

---

## 5. Admin — Đơn hàng

### GET `/api/admin/orders` — Tổng hợp đơn hàng `[ADMIN]`

**Response `200 OK`:**

```json
{
  "data": {
    "totalOrders": 27,
    "completedOrders": 19,
    "processingOrders": 5,
    "totalRevenue": 6485000,
    "customerSummaries": [
      {
        "id": "U002",
        "name": "Nguyen Van A",
        "orderCount": 12,
        "totalSpent": 3580000,
        "latestOrderCode": "ORD000027",
        "latestOrderDate": "2026-05-14T09:00:00.000Z",
        "latestOrderStatus": "completed"
      }
    ]
  }
}
```

---

### GET `/api/admin/orders/recent` — Đơn hàng gần đây `[ADMIN]`

> Trả về 5 đơn hàng mới nhất.

**Response `200 OK`:**

```json
{
  "data": [
    {
      "orderId": 27,
      "orderCode": "ORD000027",
      "fullName": "Nguyen Van A",
      "totalAmount": 550000,
      "orderDate": "2026-05-14T09:00:00.000Z",
      "orderStatus": "completed"
    }
  ]
}
```

---

## 6. Admin — Khách hàng

### GET `/api/admin/customers` — Danh sách khách hàng `[ADMIN]`

**Response `200 OK`:**

```json
{
  "data": [
    {
      "id": "U002",
      "fullName": "Nguyen Van A",
      "email": "nguyenvana@example.com",
      "phone": "0987654321",
      "address": "123 Lê Lợi",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "orderCount": 12,
      "totalSpent": 3580000,
      "latestOrderCode": "ORD000027",
      "latestOrderDate": "2026-05-14T09:00:00.000Z",
      "latestOrderStatus": "completed"
    }
  ]
}
```

---

### POST `/api/admin/customers` — Thêm khách hàng `[ADMIN]`

**Request Body:**

```json
{
  "fullName": "Tran Thi B",
  "email": "tranthib@example.com",
  "phone": "0912345678",
  "address": "456 Nguyen Hue",
  "password": "abc123"
}
```

**Response `201 Created`:**

```json
{
  "message": "Thêm khách hàng thành công",
  "user": {
    "id": "U013",
    "email": "tranthib@example.com",
    "fullName": "Tran Thi B",
    "role": "customer",
    "isActive": true
  }
}
```

---

### DELETE `/api/admin/customers/:id` — Xoá mềm khách hàng `[ADMIN]`

**Response `200 OK`:**

```json
{
  "message": "Khách hàng đã được xóa thành công",
  "id": "U002"
}
```

---

### GET `/api/admin/customers/:id/orders` — Lịch sử đơn của khách `[ADMIN]`

**Response `200 OK`:** Mảng đơn hàng cùng cấu trúc như `GET /api/orders`.

---

## 7. Admin — Báo cáo

### GET `/api/admin/reports` — Dữ liệu báo cáo `[ADMIN]`

**Query params (tùy chọn):**

- `from` — ngày bắt đầu `YYYY-MM-DD` (mặc định: đầu tháng hiện tại)
- `to` — ngày kết thúc `YYYY-MM-DD` (mặc định: cuối tháng hiện tại)

**Response `200 OK`:**

```json
{
  "data": {
    "range": {
      "from": "2026-05-01",
      "to": "2026-05-31"
    },
    "summary": {
      "totalRevenue": 6485000,
      "totalOrders": 27,
      "cancelledOrders": 3,
      "cancellationRate": 11.11,
      "newCustomers": 11,
      "returningCustomers": 2,
      "lowStockProducts": 5
    },
    "revenueSeries": [{ "day": "2026-05-01", "revenue": 450000, "orders": 3 }],
    "statusBreakdown": [
      { "status": "completed", "count": 19 },
      { "status": "pending", "count": 3 },
      { "status": "cancelled", "count": 3 }
    ],
    "topProducts": [
      {
        "productId": "P007",
        "productName": "Nho Mẫu Đơn (Shine Muscat)",
        "revenue": 1450000,
        "quantity": 3,
        "orders": 3
      }
    ],
    "inventoryAlerts": [
      {
        "productId": "P013",
        "productName": "Đào tiên hồng",
        "stock": 25,
        "soldQuantity": 1,
        "sellThroughRate": 3.85
      }
    ]
  }
}
```

---

### GET `/api/admin/reports/export` — Xuất báo cáo Excel `[ADMIN]`

**Response:** File `.xlsx` tải về trình duyệt.

---

## 8. Khác

### GET `/api/health` — Kiểm tra server

**Response `200 OK`:**

```json
{ "status": "ok" }
```

---

### POST `/api/contact` — Gửi form liên hệ

**Request Body:**

```json
{
  "fullName": "Nguyen Van A",
  "email": "user@example.com",
  "phone": "0987654321",
  "subject": "Hỏi về sản phẩm",
  "message": "Tôi muốn biết thêm về..."
}
```

**Response `200 OK`:**

```json
{
  "success": true,
  "message": "Cảm ơn bạn! Chúng tôi sẽ liên hệ lại trong thời gian sớm nhất."
}
```

---

### GET `/api/users/me/purchased-products` — Sản phẩm đã mua `[AUTH]`

> Trả về sản phẩm từ các đơn hàng có trạng thái `completed` hoặc `shipping`.

**Response `200 OK`:**

```json
{
  "data": [
    {
      "productId": "P001",
      "productName": "Táo đỏ New Zealand",
      "unitPrice": 45000,
      "quantity": 2,
      "lineTotal": 90000,
      "image": "https://...",
      "orderCode": "ORD000001",
      "orderDate": "2026-05-01T08:00:00.000Z",
      "orderStatus": "completed"
    }
  ]
}
```
