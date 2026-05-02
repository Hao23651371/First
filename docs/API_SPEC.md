# API Spec

Tài liệu này mô tả các API chính của Fresh Fruit. Các phản hồi đều theo dạng JSON.

## Quy Ước Chung

- Endpoint bảo vệ cần cookie `auth_token` hợp lệ.
- Lỗi trả về theo format:

```json
{ "message": "Nội dung lỗi" }
```

## Auth

### `POST /api/auth`

Đăng nhập người dùng.

Request:

```json
{ "email": "admin@freshfruit.com", "password": "2" }
```

Response thành công:

```json
{ "message": "Dang nhap thanh cong", "token": "...", "user": { "id": "U001", "name": "Admin FreshFruit", "role": "admin" } }
```

### `GET /api/auth/me`

Trả về người dùng hiện tại từ cookie đăng nhập.

### `POST /api/auth/logout`

Đăng xuất và xoá cookie xác thực.

## Sản Phẩm

### `GET /api/products`

Trả về danh sách sản phẩm đang hoạt động.

### `GET /api/admin/products`

Danh sách sản phẩm cho quản trị.

### `POST /api/admin/products`

Thêm sản phẩm mới.

### `PUT /api/admin/products/{id}`

Cập nhật sản phẩm.

### `DELETE /api/admin/products/{id}`

Ẩn sản phẩm.

## Đơn Hàng

### `GET /api/orders`

Trả về đơn hàng của người dùng đang đăng nhập.

### `POST /api/orders`

Tạo đơn hàng mới.

Request mẫu:

```json
{
	"fullName": "Nguyen Van A",
	"phone": "0987654321",
	"address": "123 Le Loi",
	"shippingMethod": "standard",
	"paymentMethod": "COD",
	"items": [
		{ "productId": "P001", "quantity": 2 }
	]
}
```

### `GET /api/orders/{id}`

Xem chi tiết đơn hàng theo mã hoặc id số.

### `PATCH /api/orders/{id}`

Admin cập nhật trạng thái đơn hàng.

### `POST /api/orders/{id}/cancel`

Người dùng huỷ đơn hàng của chính mình khi còn ở trạng thái `pending`.

## Dashboard Quản Trị

### `GET /api/admin/orders`

Tổng hợp số liệu đơn hàng, doanh thu và khách hàng.

### `GET /api/admin/orders/recent`

Danh sách đơn gần đây.

### `GET /api/admin/customers`

Danh sách khách hàng và thống kê mua hàng.

### `GET /api/admin/customers/{id}/orders`

Trả về lịch sử đơn của một khách hàng cho màn hình quản trị.
