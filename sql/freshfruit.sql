-- =============================
-- CREATE DATABASE
-- =============================
CREATE DATABASE freshfruit;
GO
USE freshfruit;
GO

-- =============================
-- USERS
-- =============================
CREATE TABLE users (
    id VARCHAR(50) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,

    fullName NVARCHAR(255),
    phone VARCHAR(20),

    address NVARCHAR(255),
    city NVARCHAR(100),
    district NVARCHAR(100),
    ward NVARCHAR(100),

    role VARCHAR(20) DEFAULT 'customer',
    isActive BIT DEFAULT 1,

    createdAt DATETIME DEFAULT GETDATE(),
    updatedAt DATETIME DEFAULT GETDATE()
);

ALTER TABLE users
ADD CONSTRAINT chk_role CHECK (role IN ('admin', 'customer'));

-- =============================
-- PRODUCTS
-- =============================
CREATE TABLE products (
    productId VARCHAR(50) PRIMARY KEY,
    productName NVARCHAR(255) NOT NULL,
    description NVARCHAR(500),

    price INT NOT NULL,

    stock INT DEFAULT 0,

    origin NVARCHAR(100),
    weight NVARCHAR(50),

    imageUrl VARCHAR(500),

    status VARCHAR(20) DEFAULT 'normal',
    -- Hot | Sale | New | normal

    discountPercent INT DEFAULT 0,

    isActive BIT DEFAULT 1,

    createdAt DATETIME DEFAULT GETDATE(),
    updatedAt DATETIME DEFAULT GETDATE()
);

ALTER TABLE products
ADD CONSTRAINT chk_status 
CHECK (status IN ('Hot','Sale','New','normal'));

-- =============================
-- CART
-- =============================
CREATE TABLE cart (
    cartId INT IDENTITY PRIMARY KEY,

    customerId VARCHAR(50),
    productId VARCHAR(50),

    quantity INT DEFAULT 1,

    addedAt DATETIME DEFAULT GETDATE(),

    FOREIGN KEY (customerId) REFERENCES users(id),
    FOREIGN KEY (productId) REFERENCES products(productId)
);

-- =============================
-- ORDERS
-- =============================
CREATE TABLE orders (
    orderId INT IDENTITY PRIMARY KEY,

    orderCode VARCHAR(20) UNIQUE,

    customerId VARCHAR(50),

    orderDate DATETIME DEFAULT GETDATE(),

    orderStatus VARCHAR(50) DEFAULT 'pending',

    totalAmount INT,

    paymentMethod VARCHAR(50),
    paymentStatus VARCHAR(50) DEFAULT 'unpaid',

    fullName NVARCHAR(255),
    phone VARCHAR(20),
    address NVARCHAR(255),
    shippingMethod VARCHAR(100),

    note NVARCHAR(500),

    FOREIGN KEY (customerId) REFERENCES users(id)
);

-- =============================
-- ORDER ITEMS
-- =============================
CREATE TABLE order_items (
    orderItemId INT IDENTITY PRIMARY KEY,

    orderId INT,
    productId VARCHAR(50),

    quantity INT,
    unitPrice INT,
    discount INT DEFAULT 0,
    lineTotal INT,

    FOREIGN KEY (orderId) REFERENCES orders(orderId),
    FOREIGN KEY (productId) REFERENCES products(productId)
);

-- =============================
-- SAMPLE DATA
-- =============================

-- USERS
INSERT INTO users (id,email,password,fullName,phone,address,city,district,ward,role,isActive,createdAt,updatedAt)
VALUES
('U001','admin@freshfruit.com','2',N'Admin FreshFruit','0123456789',N'1 Admin St',N'Hanoi',N'Hoan Kiem',N'', 'admin',1,GETDATE(),GETDATE()),
('U002','nguyenvana@example.com','1',N'Nguyen Van A','0987654321',N'123 Le Loi',N'Ho Chi Minh',N'District 1',N'Ward 1',N'customer',1,GETDATE(),GETDATE()),
('U003','tranthib@example.com','$2b$10$jFCjVVmb6zgjGamcEycEEujRZnC3T1pP1YG2rjdSEZtCx0CVG.eGq',N'Tran Thi B','0912345678',N'456 Tran Hung Dao',N'Da Nang',N'Hai Chau',N'Ward 2',N'customer',1,GETDATE(),GETDATE());

-- PRODUCTS
INSERT INTO products (productId,productName,description,price,stock,origin,weight,imageUrl,status,discountPercent,isActive,createdAt,updatedAt)
VALUES
('P001',N'Táo đỏ',N'Táo đỏ ngọt, tươi',45000,120,N'New Zealand','1kg','https://tse3.mm.bing.net/th/id/OIP.w7ph8HRdI4pi-2_utOHNpQHaGU?pid=Api&h=220&P=0','Sale',10,1,GETDATE(),GETDATE()),
('P002',N'Chuối tiêu',N'Chuối tiêu chín vàng',18000,200,N'Việt Nam','2-3kg','https://tse3.mm.bing.net/th/id/OIP.1CHYBLG9h72Y4KXlh-um-QHaEu?pid=Api&h=220&P=0','New',0,1,GETDATE(),GETDATE()),
('P003',N'Cam sành',N'Cam sành trái to',35000,90,N'Việt Nam','1kg','https://fresco.vn/public/upload/product/cam-sanh-loai-2-kg-H99WFTzMfg.jpg','Sale',5,1,GETDATE(),GETDATE()),
('P004',N'Xoài cát',N'Xoài cát thơm ngọt',60000,60,N'Việt Nam','1-2kg','https://cdn.tgdd.vn/Products/Images/8788/222842/bhx/xoai-cat-hoa-loc-chin-tui-1kg-1-3-trai-202211171439042124.jpg','Hot',0,1,GETDATE(),GETDATE()),
('P005',N'Dâu tây',N'Dâu tây sạch',120000,40,N'Hàn Quốc','500g','https://res.cloudinary.com/dxk6xlsre/image/upload/v1777524115/dautay_mecn9z.jpg','New',0,1,GETDATE(),GETDATE()),
('P006',N'Dừa tươi',N'Dừa xiêm tươi',25000,150,N'Bến Tre','1 trái','https://res.cloudinary.com/dxk6xlsre/image/upload/v1777524262/duatuoi_ilxomo.png','normal',0,1,GETDATE(),GETDATE()),

('P007', N'Nho', N'Nho mẫu đơn xanh, vị kẹo ngọt', 550000, 30, N'Nhật Bản', '500g', 'https://product.hstatic.net/200000423303/product/nho_mau_don_han_quoc_f5a8965f1ce2426d9d50c15b7636d6fc_large.png', 'Hot', 10, 1, GETDATE(), GETDATE()),
('P008', N'Việt quất', N'Việt quất tươi mọng nước', 85000, 80, N'Mỹ', '125g', 'https://csfood.vn/wp-content/uploads/2019/05/Vi%E1%BB%87t-qu%E1%BB%91c.png', 'New', 0, 1, GETDATE(), GETDATE()),
('P009', N'Sầu riêng Ri6', N'Sầu riêng cơm vàng hạt lép', 150000, 50, N'Việt Nam', '2-3kg', 'https://img5.thuthuatphanmem.vn/uploads/2021/12/29/anh-nen-trai-sau-rieng-ngon-nhat_042722109.jpg', 'Hot', 0, 1, GETDATE(), GETDATE()),

('P010', N'Măng cụt', N'Măng cụt Bảo Lộc chua ngọt', 75000, 100, N'Việt Nam', '1kg', 'https://file.hstatic.net/1000377918/file/anh-trong-bai-viet_53b0060e71034684be74e4ee82f61d38.jpg', 'Sale', 5, 1, GETDATE(), GETDATE()),



('P011', N'Lê Hàn Quốc', N'Lê vàng size lớn, cực giòn', 95000, 45, N'Hàn Quốc', '800g', 'https://cdn.abphotos.link/photos/resized/1000x/2023/02/10/1676023300_cQ7zP3eN9L0kjiAb_1676023568-phpqjcivy.png', 'Normal', 0, 1, GETDATE(), GETDATE()),
('P012', N'Bơ sáp', N'Bơ sáp Đắk Lắk dẻo thơm', 45000, 70, N'Việt Nam', '1kg', 'https://4.bp.blogspot.com/-Ttjg783w8kI/VXp7Gdk210I/AAAAAAAAAgg/DwwyNL3_6mA/s1600/bo-sap-daklak-ngon.jpg', 'New', 0, 1, GETDATE(), GETDATE()),
('P013', N'Đào tiên', N'Đào tiên hồng hào, mọng nước', 110000, 25, N'Trung Quốc', '1kg', 'https://360fruit.vn/uploads/file/360%20fruit%20bai%20viet/dao-tuyet.jpg', 'Hot', 0, 1, GETDATE(), GETDATE()),
('P014', N'Thanh long', N'Thanh long ruột đỏ ngọt đậm', 30000, 150, N'Việt Nam', '1kg', 'https://tse1.mm.bing.net/th/id/OIP.QQTqgjhgzQ1WrV0fKpl29gHaD4?pid=Api&h=220&P=0', 'Sale', 15, 1, GETDATE(), GETDATE()),
('P015', N'Kiwi vàng', N'Kiwi vàng Zespri giàu vitamin', 160000, 60, N'New Zealand', '500g', 'https://c.pxhere.com/photos/7f/b8/food_fruits_kiwis-1074480.jpg!d', 'New', 5, 1, GETDATE(), GETDATE()),


('P016', N'Dưa hấu', N'Dưa hấu đỏ ngọt mát', 25000, 100, N'Việt Nam', '2-4kg', 'https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=800&q=80', 'Sale', 5, 1, GETDATE(), GETDATE()),

('P017', N'Dứa (thơm)', N'Dứa chín vàng, thơm ngọt', 20000, 120, N'Việt Nam', '1 trái', 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=800&q=80', 'New', 0, 1, GETDATE(), GETDATE()),

('P018', N'Ổi', N'Ổi giòn ngọt, ít hạt', 30000, 90, N'Việt Nam', '1kg', 'https://inkythuatso.com/uploads/thumbnails/800/2023/03/4-hinh-anh-qua-oi-inkythuatso-27-11-03-29.jpg', 'Normal', 0, 1, GETDATE(), GETDATE()),

('P019', N'Chôm chôm', N'Chôm chôm tươi, ngọt thanh', 40000, 80, N'Việt Nam', '1kg', 'https://cayantrai.vn/wp-content/uploads/2025/03/chom-chom-thai-2.jpg', 'Hot', 10, 1, GETDATE(), GETDATE()),

('P020', N'Nhãn lồng', N'Nhãn Hưng Yên thơm ngon', 55000, 70, N'Việt Nam', '1kg', 'https://danviet.ex-cdn.com/files/f1/upload/3-2015/images/2015-07-28/1438076053-cui3.jpg', 'Sale', 5, 1, GETDATE(), GETDATE()),

('P021', N'Vải thiều', N'Vải thiều Bắc Giang', 60000, 85, N'Việt Nam', '1kg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9joWhl5tkRQJXjLDU4LadRHlWolWKfMuOEw&s', 'Hot', 10, 1, GETDATE(), GETDATE()),

('P022', N'Lựu đỏ', N'Lựu đỏ mọng nước', 70000, 60, N'Trung Quốc', '1kg', 'https://suckhoedoisong.qltns.mediacdn.vn/Images/duylinh/2018/11/18/pomegranate_image_hrws.png', 'New', 0, 1, GETDATE(), GETDATE()),

('P023', N'Mận hậu', N'Mận hậu Sơn La chua ngọt', 50000, 75, N'Việt Nam', '1kg', 'https://binhdienonline.com/thumbs_size/product/2021_04/man-hau/[550x550-cr]man-bac-1_1.jpg', 'Sale', 5, 1, GETDATE(), GETDATE()),

('P024', N'Dưa lưới', N'Dưa lưới ruột cam ngọt', 90000, 40, N'Việt Nam', '1.5kg', 'https://cdn.tgdd.vn/Files/2020/06/20/1264372/cong-dung-cua-dua-luoi-cac-loai-tren-thi-truong-v-11.jpg', 'Hot', 0, 1, GETDATE(), GETDATE()),

('P025', N'Cherry đỏ', N'Cherry Mỹ nhập khẩu', 220000, 30, N'Mỹ', '500g', 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&w=800&q=80', 'Hot', 5, 1, GETDATE(), GETDATE()),

('P026', N'Nho đen', N'Nho đen không hạt', 85000, 65, N'Mỹ', '500g', 'https://traicaytonyteo.com/uploads/source/anh-web-ngoc/nho-den-khong-hat-my.jpg', 'New', 0, 1, GETDATE(), GETDATE()),

('P027', N'Táo xanh', N'Táo xanh giòn chua nhẹ', 50000, 90, N'Mỹ', '1kg', 'https://res.cloudinary.com/dxk6xlsre/image/upload/v1777634496/anhtaoxanh_b0zpnd.jpg', 'Normal', 0, 1, GETDATE(), GETDATE()),

('P028', N'Dâu tằm', N'Dâu tằm tươi ngon', 60000, 50, N'Việt Nam', '500g', 'https://res.cloudinary.com/dxk6xlsre/image/upload/v1777634400/anhdautam_wir6n8.jpg', 'Sale', 5, 1, GETDATE(), GETDATE()),

('P029', N'Sapoche', N'Sapoche chín mềm ngọt', 35000, 70, N'Việt Nam', '1kg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSd2cPhXKT1cG1KNkZ3n7O5EIi9pFkfHmOXw&s', 'Normal', 0, 1, GETDATE(), GETDATE()),

('P030', N'Mít Thái', N'Mít Thái múi to, ngọt', 45000, 55, N'Việt Nam', '2-3kg', 'https://cafefcdn.com/203337114487263232/2022/3/25/photo-4-16481758595741567396634.jpg', 'Hot', 0, 1, GETDATE(), GETDATE());


-- CART
INSERT INTO cart (customerId,productId,quantity,addedAt)
VALUES
('U002','P001',2,GETDATE()),
('U002','P003',1,GETDATE()),
('U003','P005',1,GETDATE());

-- ORDERS
DECLARE @order1 INT, @order2 INT;

INSERT INTO orders (orderCode, customerId,orderDate,orderStatus,totalAmount,paymentMethod,paymentStatus,fullName,phone,address,note)
VALUES ('ORD000001', 'U002',GETDATE(),'confirmed',90000,'COD','paid',N'Nguyen Van A','0987654321',N'123 Le Loi',N'Giao trong ngày');
SET @order1 = SCOPE_IDENTITY();

INSERT INTO order_items (orderId,productId,quantity,unitPrice,discount,lineTotal)
VALUES (@order1,'P001',2,45000,0,90000);

INSERT INTO orders (orderCode, customerId,orderDate,orderStatus,totalAmount,paymentMethod,paymentStatus,fullName,phone,address,note)
VALUES ('ORD000002', 'U003',GETDATE(),'pending',170000,'Online','unpaid',N'Tran Thi B','0912345678',N'456 Tran Hung Dao',N'Giao sáng mai');
SET @order2 = SCOPE_IDENTITY();

INSERT INTO order_items (orderId,productId,quantity,unitPrice,discount,lineTotal)
VALUES
(@order2,'P005',1,120000,0,120000),
(@order2,'P006',2,25000,0,50000);
ALTER TABLE orders
ADD CONSTRAINT chk_order_status 
CHECK (orderStatus IN ('pending','confirmed','shipping','completed','cancelled'));