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
('P002',N'Chuối tiêu',N'Chuối tiêu chín vàng',18000,200,N'Việt Nam','2-3kg','https://tse1.mm.bing.net/th/id/OIP.jZOuGtglsbzXtDF_F-Im4gHaEH?pid=Api&h=220&P=0','New',0,1,GETDATE(),GETDATE()),
('P003',N'Cam sành',N'Cam sành trái to',35000,90,N'Việt Nam','1kg','https://fresco.vn/public/upload/product/cam-sanh-loai-2-kg-H99WFTzMfg.jpg','Sale',5,1,GETDATE(),GETDATE()),
('P004',N'Xoài cát',N'Xoài cát thơm ngọt',60000,60,N'Việt Nam','1-2kg','https://cdn.tgdd.vn/Products/Images/8788/222842/bhx/xoai-cat-hoa-loc-chin-tui-1kg-1-3-trai-202211171439042124.jpg','Hot',0,1,GETDATE(),GETDATE()),
('P005',N'Dâu tây',N'Dâu tây sạch',120000,40,N'Hàn Quốc','500g','https://res.cloudinary.com/dxk6xlsre/image/upload/v1777524115/dautay_mecn9z.jpg','New',0,1,GETDATE(),GETDATE()),
('P006',N'Dừa tươi',N'Dừa xiêm tươi',25000,150,N'Bến Tre','1 trái','https://res.cloudinary.com/dxk6xlsre/image/upload/v1777524262/duatuoi_ilxomo.png','normal',0,1,GETDATE(),GETDATE());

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