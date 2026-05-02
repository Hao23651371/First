# Hướng Dẫn Setup Database MySQL cho FreshFruit

## 1. Yêu cầu
- MySQL 5.7+ hoặc MySQL 8.0+
- MySQL Client hoặc MySQL Workbench

## 2. Các Bước Thực Hiện

### Cách 1: Dùng MySQL Command Line

```bash
# Mở Command Prompt/PowerShell và kết nối MySQL
mysql -u root -p

# Hoặc nếu root không có password
mysql -u root
```

Sau đó nhập 2 lệnh:

```sql
-- Chạy file tạo bảng
SOURCE sql/01-create-tables.sql;

-- Chạy file chèn dữ liệu
SOURCE sql/02-insert-sample-data.sql;
```

### Cách 2: Dùng MySQL Workbench
1. Mở MySQL Workbench
2. Kết nối đến MySQL Server
3. File → Open SQL Script → Chọn `01-create-tables.sql`
4. Click ⚡ Execute
5. Repeat với `02-insert-sample-data.sql`

### Cách 3: Dùng SQL Server Management Studio (nếu có SQL Server)
1. Mở SSMS
2. Kết nối Server
3. File → Open → Chọn file SQL
4. Click Execute

## 3. Kiểm Tra Kết Quả

```sql
USE freshfruit;

-- Xem danh sách sản phẩm
SELECT * FROM products LIMIT 5;

-- Xem danh sách khách hàng
SELECT * FROM customers;

-- Xem danh sách hóa đơn
SELECT * FROM orders;

-- Xem bài viết blog
SELECT * FROM blog_articles;
```

## 4. Cấu Trúc Database

| Bảng | Bản ghi |
|------|--------|
| products | 20 sản phẩm |
| promotion_vouchers | 4 voucher |
| promotion_products | 17 sản phẩm khuyến mãi |
| customers | 6 khách hàng |
| orders | 5 hóa đơn |
| order_items | 12 dòng hàng |
| blog_articles | 6 bài viết |

## 5. Thông Tin Kết Nối Cho .env

Thêm vào file `.env.local`:

```
DATABASE_URL="mysql://root:password@localhost:3306/freshfruit"
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=freshfruit
```

## 6. Tiếp Theo: Cài Đặt Prisma ORM

```bash
npm install @prisma/client
npm install -D prisma

# Khởi tạo Prisma
npx prisma init

# Tạo migration từ database hiện tại
npx prisma db pull

# Sinh Prisma Client
npx prisma generate
```

Done! 🎉

## 7. Dữ Liệu Mẫu Lâu Năm Cho Trang Reports (SQL Server)

Nếu cần dữ liệu dày để test `admin/reports` như một cửa hàng vận hành lâu năm, chạy thêm script:

```sql
USE freshfruit;
GO

:r sql/sample-long-history.sql
```

Script này sẽ:
- Bổ sung thêm nhiều khách hàng mẫu.
- Sinh ~2200 đơn hàng trong 24 tháng gần nhất.
- Sinh `order_items` ngẫu nhiên theo sản phẩm đang có.
