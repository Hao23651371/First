# ERD — Schema Cơ Sở Dữ Liệu

## Sơ đồ quan hệ (Mermaid ERD)

```mermaid
erDiagram
    users ||--o{ orders       : "đặt hàng"
    users ||--o{ cart         : "có giỏ hàng"
    orders ||--o{ order_items : "gồm các mục"
    products ||--o{ cart       : "được thêm vào"
    products ||--o{ order_items : "xuất hiện trong"

    users {
        string  id            PK  "VD: U001"
        string  email         UK  "unique, bắt buộc"
        string  password          "bcrypt hash"
        string  fullName          "nullable"
        string  phone             "nullable, 10 chữ số"
        string  address           "nullable"
        string  city              "nullable"
        string  district          "nullable"
        string  ward              "nullable"
        string  role              "admin | customer"
        boolean isActive          "soft delete"
        string  createdAt         "ISO 8601"
        string  updatedAt         "ISO 8601"
    }

    products {
        string  productId     PK  "VD: P001"
        string  productName       "bắt buộc"
        string  description       "nullable"
        number  price             "VND, bắt buộc"
        number  stock             "số lượng tồn kho"
        string  origin            "nullable, nơi xuất xứ"
        string  weight            "nullable, VD: 1kg"
        string  imageUrl          "nullable, URL ảnh"
        string  status            "Hot | Sale | New | normal"
        number  discountPercent   "0-100, mặc định 0"
        boolean isActive          "soft delete"
        string  createdAt         "ISO 8601"
        string  updatedAt         "ISO 8601"
    }

    cart {
        number  cartId        PK  "tự tăng"
        string  customerId    FK  "→ users.id"
        string  productId     FK  "→ products.productId"
        number  quantity          "số lượng, >= 1"
        string  addedAt           "ISO 8601"
    }

    orders {
        number  orderId       PK  "tự tăng"
        string  orderCode     UK  "VD: ORD000001"
        string  customerId    FK  "→ users.id"
        string  orderDate         "ISO 8601"
        string  orderStatus       "pending|confirmed|shipping|completed|cancelled"
        number  totalAmount       "VND"
        string  paymentMethod     "COD | Online"
        string  paymentStatus     "paid | unpaid"
        string  fullName          "tên người nhận"
        string  phone             "SĐT người nhận"
        string  address           "địa chỉ giao hàng"
        string  shippingMethod    "standard | express"
        string  note              "nullable, ghi chú"
    }

    order_items {
        number  orderItemId   PK  "tự tăng"
        number  orderId       FK  "→ orders.orderId"
        string  productId     FK  "→ products.productId"
        number  quantity          ">= 1"
        number  unitPrice         "giá tại thời điểm đặt (VND)"
        number  discount          "số tiền giảm (VND)"
        number  lineTotal         "quantity × unitPrice − discount"
    }
```

---

## Mô tả chi tiết từng bảng

### `users` — Người dùng

| Cột         | Kiểu      | Ràng buộc                | Mô tả                       |
| ----------- | --------- | ------------------------ | --------------------------- |
| `id`        | `string`  | PK                       | Dạng `U001`, `U002`, ...    |
| `email`     | `string`  | UNIQUE, NOT NULL         | Dùng để đăng nhập           |
| `password`  | `string`  | NOT NULL                 | Mã hoá bằng bcrypt          |
| `fullName`  | `string`  | nullable                 | Tên hiển thị                |
| `phone`     | `string`  | nullable                 | 10 chữ số, bắt đầu bằng `0` |
| `address`   | `string`  | nullable                 | Địa chỉ đường/phố           |
| `city`      | `string`  | nullable                 | Tỉnh/Thành phố              |
| `district`  | `string`  | nullable                 | Quận/Huyện                  |
| `ward`      | `string`  | nullable                 | Phường/Xã                   |
| `role`      | `enum`    | NOT NULL                 | `admin` hoặc `customer`     |
| `isActive`  | `boolean` | NOT NULL, default `true` | `false` = đã bị xóa mềm     |
| `createdAt` | `string`  | NOT NULL                 | ISO 8601                    |
| `updatedAt` | `string`  | NOT NULL                 | ISO 8601                    |

**Seed data:** 12 users (1 admin + 11 khách hàng)

---

### `products` — Sản phẩm

| Cột               | Kiểu      | Ràng buộc      | Mô tả                          |
| ----------------- | --------- | -------------- | ------------------------------ |
| `productId`       | `string`  | PK             | Dạng `P001`, `P002`, ...       |
| `productName`     | `string`  | NOT NULL       | Tên sản phẩm                   |
| `description`     | `string`  | nullable       | Mô tả chi tiết                 |
| `price`           | `number`  | NOT NULL, > 0  | Giá gốc, đơn vị VND            |
| `stock`           | `number`  | NOT NULL, >= 0 | Số lượng tồn kho               |
| `origin`          | `string`  | nullable       | Quốc gia/vùng xuất xứ          |
| `weight`          | `string`  | nullable       | VD:`1kg`, `500g`               |
| `imageUrl`        | `string`  | nullable       | URL ảnh sản phẩm               |
| `status`          | `enum`    | NOT NULL       | `Hot`, `Sale`, `New`, `normal` |
| `discountPercent` | `number`  | default 0      | Phần trăm giảm giá (0–100)     |
| `isActive`        | `boolean` | default `true` | `false` = đã ẩn khỏi cửa hàng  |
| `createdAt`       | `string`  | NOT NULL       | ISO 8601                       |
| `updatedAt`       | `string`  | NOT NULL       | ISO 8601                       |

**Seed data:** 30 sản phẩm (P001–P030)

---

### `cart` — Giỏ hàng

| Cột          | Kiểu     | Ràng buộc                | Mô tả                 |
| ------------ | -------- | ------------------------ | --------------------- |
| `cartId`     | `number` | PK, AUTO                 | Khoá chính tự tăng    |
| `customerId` | `string` | FK →`users.id`           | Người dùng sở hữu giỏ |
| `productId`  | `string` | FK →`products.productId` | Sản phẩm được thêm    |
| `quantity`   | `number` | NOT NULL, >= 1           | Số lượng              |
| `addedAt`    | `string` | NOT NULL                 | ISO 8601              |

> **Lưu ý:** Trạng thái giỏ hàng trên client được quản lý bằng **Zustand**. Bảng `cart` trong mock DB dùng để persist server-side nếu cần.

---

### `orders` — Đơn hàng

| Cột              | Kiểu     | Ràng buộc      | Mô tả                          |
| ---------------- | -------- | -------------- | ------------------------------ |
| `orderId`        | `number` | PK, AUTO       | Khoá chính tự tăng             |
| `orderCode`      | `string` | UNIQUE         | Dạng `ORD000001`, tăng tự động |
| `customerId`     | `string` | FK →`users.id` | Người đặt hàng                 |
| `orderDate`      | `string` | NOT NULL       | ISO 8601                       |
| `orderStatus`    | `enum`   | NOT NULL       | Xem bảng trạng thái bên dưới   |
| `totalAmount`    | `number` | NOT NULL       | Tổng tiền VND                  |
| `paymentMethod`  | `string` | nullable       | `COD`, `Online`                |
| `paymentStatus`  | `string` | NOT NULL       | `paid`, `unpaid`               |
| `fullName`       | `string` | nullable       | Tên người nhận hàng            |
| `phone`          | `string` | nullable       | SĐT người nhận                 |
| `address`        | `string` | nullable       | Địa chỉ giao hàng đầy đủ       |
| `shippingMethod` | `string` | nullable       | `standard`, `express`          |
| `note`           | `string` | nullable       | Ghi chú đặc biệt               |

**Vòng đời trạng thái đơn hàng:**

```
pending → confirmed → shipping → completed
    └──────────────────────────→ cancelled
```

| Trạng thái  | Ý nghĩa                   |
| ----------- | ------------------------- |
| `pending`   | Vừa đặt, chờ xử lý        |
| `confirmed` | Admin đã xác nhận         |
| `shipping`  | Đang giao hàng            |
| `completed` | Giao thành công           |
| `cancelled` | Đã huỷ (chỉ từ `pending`) |

**Seed data:** 27 đơn hàng

---

### `order_items` — Chi tiết đơn hàng

| Cột           | Kiểu     | Ràng buộc                | Mô tả                                                                       |
| ------------- | -------- | ------------------------ | --------------------------------------------------------------------------- |
| `orderItemId` | `number` | PK, AUTO                 | Khoá chính tự tăng                                                          |
| `orderId`     | `number` | FK →`orders.orderId`     | Thuộc đơn hàng nào                                                          |
| `productId`   | `string` | FK →`products.productId` | Sản phẩm gì                                                                 |
| `quantity`    | `number` | NOT NULL, >= 1           | Số lượng                                                                    |
| `unitPrice`   | `number` | NOT NULL                 | Giá tại thời điểm đặt (VND) — snapshot, không thay đổi khi sản phẩm đổi giá |
| `discount`    | `number` | NOT NULL, >= 0           | Số tiền giảm trực tiếp (VND)                                                |
| `lineTotal`   | `number` | NOT NULL                 | `quantity × unitPrice − discount`                                           |

**Seed data:** 90 order items

![1779019380700](image/ERD/1779019380700.png)

---

## Quy tắc nghiệp vụ quan trọng

1. **Stock deduction:** Khi tạo đơn hàng, `products.stock` bị trừ ngay trong cùng một transaction.
2. **Stock restore:** Khi huỷ đơn hàng (`pending → cancelled`), stock được cộng lại.
3. **Price snapshot:** `order_items.unitPrice` lưu giá tại thời điểm đặt — không bị ảnh hưởng nếu admin đổi giá sản phẩm sau đó.
4. **Soft delete:** Cả `users` và `products` đều dùng soft delete (`isActive = false`) — không xoá cứng khỏi DB.
5. **Admin block:** Không thể xoá sản phẩm nếu còn đơn hàng đang ở trạng thái `pending`, `confirmed`, hoặc `shipping`.
