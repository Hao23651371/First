# ERD

## Bảng Chính

- `users`: lưu người dùng, vai trò và thông tin liên hệ.
- `products`: lưu sản phẩm, giá, tồn kho, trạng thái và ảnh.
- `cart`: lưu giỏ hàng theo người dùng và sản phẩm.
- `orders`: lưu đơn hàng, thông tin giao hàng và trạng thái thanh toán.
- `order_items`: lưu chi tiết từng sản phẩm trong đơn hàng.

## Quan Hệ

- Một `user` có nhiều `cart`.
- Một `user` có nhiều `orders`.
- Một `order` có nhiều `order_items`.
- Một `product` có thể xuất hiện trong nhiều `cart` và `order_items`.

## Sơ Đồ Tóm Tắt

```mermaid
erDiagram
	users ||--o{ cart : owns
	users ||--o{ orders : places
	products ||--o{ cart : appears_in
	products ||--o{ order_items : included_in
	orders ||--o{ order_items : contains

	users {
		string id PK
		string email
		string role
	}

	products {
		string productId PK
		string productName
		int price
		int stock
	}

	cart {
		int cartId PK
		string customerId FK
		string productId FK
		int quantity
	}

	orders {
		int orderId PK
		string orderCode
		string customerId FK
		int totalAmount
		string orderStatus
	}

	order_items {
		int orderItemId PK
		int orderId FK
		string productId FK
		int quantity
		int lineTotal
	}
```
