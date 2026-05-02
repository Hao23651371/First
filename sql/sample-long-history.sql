-- =============================================
-- SAMPLE DATA FOR LONG-RUNNING STORE (REPORTS)
-- SQL Server script
-- =============================================
USE freshfruit;
GO

SET NOCOUNT ON;

-- 1) Add additional customer accounts if missing
DECLARE @u INT = 100;
WHILE @u <= 180
BEGIN
  DECLARE @uid VARCHAR(50) = CONCAT('U', RIGHT(REPLICATE('0', 3) + CAST(@u AS VARCHAR(3)), 3));

  IF NOT EXISTS (SELECT 1 FROM users WHERE id = @uid)
  BEGIN
    INSERT INTO users (id, email, password, fullName, phone, address, city, district, ward, role, isActive, createdAt, updatedAt)
    VALUES (
      @uid,
      CONCAT('customer', @u, '@example.com'),
      '1',
      CONCAT(N'Khach ', @u),
      CONCAT('09', RIGHT(REPLICATE('0', 8) + CAST(@u * 97 AS VARCHAR(8)), 8)),
      CONCAT(N'So ', @u, N' Duong Mau'),
      N'TP. Ho Chi Minh',
      N'Quan 1',
      N'Phuong 1',
      'customer',
      1,
      DATEADD(DAY, -1 * (ABS(CHECKSUM(NEWID())) % 900), GETDATE()),
      GETDATE()
    );
  END

  SET @u += 1;
END

-- 2) Generate historical orders over 24 months
DECLARE @startDate DATE = DATEADD(MONTH, -24, DATEFROMPARTS(YEAR(GETDATE()), MONTH(GETDATE()), 1));
DECLARE @endDate DATE = CAST(GETDATE() AS DATE);
DECLARE @dayRange INT = DATEDIFF(DAY, @startDate, @endDate);

DECLARE @i INT = 1;
DECLARE @targetOrders INT = 2200;

WHILE @i <= @targetOrders
BEGIN
  DECLARE @customerId VARCHAR(50);
  DECLARE @orderStatus VARCHAR(50);
  DECLARE @paymentStatus VARCHAR(50);
  DECLARE @paymentMethod VARCHAR(50);
  DECLARE @orderDate DATETIME;
  DECLARE @orderCode VARCHAR(20);
  DECLARE @orderId INT;
  DECLARE @itemsCount INT;
  DECLARE @j INT;
  DECLARE @lineTotal INT;
  DECLARE @qty INT;
  DECLARE @unitPrice INT;
  DECLARE @discount INT;
  DECLARE @productId VARCHAR(50);

  SELECT TOP 1 @customerId = id
  FROM users
  WHERE role = 'customer' AND isActive = 1
  ORDER BY NEWID();

  DECLARE @statusSeed INT = ABS(CHECKSUM(NEWID())) % 100;
  SET @orderStatus = CASE
    WHEN @statusSeed < 58 THEN 'completed'
    WHEN @statusSeed < 74 THEN 'confirmed'
    WHEN @statusSeed < 86 THEN 'shipping'
    WHEN @statusSeed < 95 THEN 'pending'
    ELSE 'cancelled'
  END;

  SET @paymentStatus = CASE
    WHEN @orderStatus IN ('completed', 'confirmed', 'shipping') THEN 'paid'
    WHEN @orderStatus = 'cancelled' THEN 'refunded'
    ELSE 'unpaid'
  END;

  SET @paymentMethod = CASE ABS(CHECKSUM(NEWID())) % 3
    WHEN 0 THEN 'COD'
    WHEN 1 THEN 'Banking'
    ELSE 'Momo'
  END;

  SET @orderDate = DATEADD(MINUTE, ABS(CHECKSUM(NEWID())) % 1440, DATEADD(DAY, ABS(CHECKSUM(NEWID())) % (@dayRange + 1), CAST(@startDate AS DATETIME)));
  SET @orderCode = CONCAT('OL', RIGHT(REPLICATE('0', 8) + CAST(@i AS VARCHAR(8)), 8));

  INSERT INTO orders (
    orderCode,
    customerId,
    orderDate,
    orderStatus,
    totalAmount,
    paymentMethod,
    paymentStatus,
    fullName,
    phone,
    address,
    shippingMethod,
    note
  )
  SELECT
    @orderCode,
    @customerId,
    @orderDate,
    @orderStatus,
    0,
    @paymentMethod,
    @paymentStatus,
    u.fullName,
    u.phone,
    u.address,
    CASE WHEN ABS(CHECKSUM(NEWID())) % 5 = 0 THEN 'express' ELSE 'standard' END,
    N'Don hang sinh du lieu bao cao'
  FROM users u
  WHERE u.id = @customerId;

  SET @orderId = SCOPE_IDENTITY();
  SET @itemsCount = (ABS(CHECKSUM(NEWID())) % 4) + 1;
  SET @j = 1;

  WHILE @j <= @itemsCount
  BEGIN
    SELECT TOP 1
      @productId = productId,
      @unitPrice = price,
      @discount = ISNULL(discountPercent, 0)
    FROM products
    WHERE isActive = 1
    ORDER BY NEWID();

    SET @qty = (ABS(CHECKSUM(NEWID())) % 5) + 1;
    SET @lineTotal = (@unitPrice * @qty) - ((@unitPrice * @qty * @discount) / 100);

    INSERT INTO order_items (orderId, productId, quantity, unitPrice, discount, lineTotal)
    VALUES (@orderId, @productId, @qty, @unitPrice, @discount, @lineTotal);

    SET @j += 1;
  END

  UPDATE o
  SET o.totalAmount = (
    SELECT COALESCE(SUM(oi.lineTotal), 0)
    FROM order_items oi
    WHERE oi.orderId = @orderId
  )
  FROM orders o
  WHERE o.orderId = @orderId;

  SET @i += 1;
END

PRINT 'Sample long-history data inserted successfully.';
