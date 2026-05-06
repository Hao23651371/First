// src/data/mockData.ts
// Thay thế file sql/freshfruit.sql — toàn bộ dữ liệu mẫu trong 1 file

export interface User {
  id: string;
  email: string;
  password: string;
  fullName: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  district: string | null;
  ward: string | null;
  role: 'admin' | 'customer';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  productId: string;
  productName: string;
  description: string | null;
  price: number;
  stock: number;
  origin: string | null;
  weight: string | null;
  imageUrl: string | null;
  status: 'Hot' | 'Sale' | 'New' | 'normal';
  discountPercent: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  orderId: number;
  orderCode: string;
  customerId: string;
  orderDate: string;
  orderStatus: 'pending' | 'confirmed' | 'shipping' | 'completed' | 'cancelled';
  totalAmount: number;
  paymentMethod: string | null;
  paymentStatus: string;
  fullName: string | null;
  phone: string | null;
  address: string | null;
  shippingMethod: string | null;
  note: string | null;
}

export interface OrderItem {
  orderItemId: number;
  orderId: number;
  productId: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  lineTotal: number;
}

export interface CartItem {
  cartId: number;
  customerId: string;
  productId: string;
  quantity: number;
  addedAt: string;
}

// ─── USERS ────────────────────────────────────────────────────────────────────

export const users: User[] = [
  {
    id: 'U001',
    email: 'admin@freshfruit.com',
    password: '2',
    fullName: 'Admin FreshFruit',
    phone: '0123456789',
    address: '1 Admin St',
    city: 'Hanoi',
    district: 'Hoan Kiem',
    ward: '',
    role: 'admin',
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    id: 'U002',
    email: 'nguyenvana@example.com',
    password: '1',
    fullName: 'Nguyen Van A',
    phone: '0987654321',
    address: '123 Le Loi',
    city: 'Ho Chi Minh',
    district: 'District 1',
    ward: 'Ward 1',
    role: 'customer',
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    id: 'U003',
    email: 'tranthib@example.com',
    password: '$2b$10$jFCjVVmb6zgjGamcEycEEujRZnC3T1pP1YG2rjdSEZtCx0CVG.eGq',
    fullName: 'Tran Thi B',
    phone: '0912345678',
    address: '456 Tran Hung Dao',
    city: 'Da Nang',
    district: 'Hai Chau',
    ward: 'Ward 2',
    role: 'customer',
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
];

// ─── PRODUCTS ─────────────────────────────────────────────────────────────────

export const products: Product[] = [
  {
    productId: 'P001',
    productName: 'Táo đỏ',
    description: 'Táo đỏ ngọt, tươi',
    price: 45000,
    stock: 120,
    origin: 'New Zealand',
    weight: '1kg',
    imageUrl:
      'https://tse3.mm.bing.net/th/id/OIP.w7ph8HRdI4pi-2_utOHNpQHaGU?pid=Api&h=220&P=0',
    status: 'Sale',
    discountPercent: 10,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P002',
    productName: 'Chuối tiêu',
    description: 'Chuối tiêu chín vàng',
    price: 18000,
    stock: 200,
    origin: 'Việt Nam',
    weight: '2-3kg',
    imageUrl:
      'https://tse3.mm.bing.net/th/id/OIP.1CHYBLG9h72Y4KXlh-um-QHaEu?pid=Api&h=220&P=0',
    status: 'New',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P003',
    productName: 'Cam sành',
    description: 'Cam sành trái to',
    price: 35000,
    stock: 90,
    origin: 'Việt Nam',
    weight: '1kg',
    imageUrl:
      'https://fresco.vn/public/upload/product/cam-sanh-loai-2-kg-H99WFTzMfg.jpg',
    status: 'Sale',
    discountPercent: 5,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P004',
    productName: 'Xoài cát',
    description: 'Xoài cát thơm ngọt',
    price: 60000,
    stock: 60,
    origin: 'Việt Nam',
    weight: '1-2kg',
    imageUrl:
      'https://cdn.tgdd.vn/Products/Images/8788/222842/bhx/xoai-cat-hoa-loc-chin-tui-1kg-1-3-trai-202211171439042124.jpg',
    status: 'Hot',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P005',
    productName: 'Dâu tây',
    description: 'Dâu tây sạch',
    price: 120000,
    stock: 40,
    origin: 'Hàn Quốc',
    weight: '500g',
    imageUrl:
      'https://res.cloudinary.com/dxk6xlsre/image/upload/v1777524115/dautay_mecn9z.jpg',
    status: 'New',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P006',
    productName: 'Dừa tươi',
    description: 'Dừa xiêm tươi',
    price: 25000,
    stock: 150,
    origin: 'Bến Tre',
    weight: '1 trái',
    imageUrl:
      'https://res.cloudinary.com/dxk6xlsre/image/upload/v1777524262/duatuoi_ilxomo.png',
    status: 'normal',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P007',
    productName: 'Nho',
    description: 'Nho mẫu đơn xanh, vị kẹo ngọt',
    price: 550000,
    stock: 30,
    origin: 'Nhật Bản',
    weight: '500g',
    imageUrl:
      'https://product.hstatic.net/200000423303/product/nho_mau_don_han_quoc_f5a8965f1ce2426d9d50c15b7636d6fc_large.png',
    status: 'Hot',
    discountPercent: 10,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P008',
    productName: 'Việt quất',
    description: 'Việt quất tươi mọng nước',
    price: 85000,
    stock: 80,
    origin: 'Mỹ',
    weight: '125g',
    imageUrl:
      'https://csfood.vn/wp-content/uploads/2019/05/Vi%E1%BB%87t-qu%E1%BB%91c.png',
    status: 'New',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P009',
    productName: 'Sầu riêng Ri6',
    description: 'Sầu riêng cơm vàng hạt lép',
    price: 150000,
    stock: 50,
    origin: 'Việt Nam',
    weight: '2-3kg',
    imageUrl:
      'https://img5.thuthuatphanmem.vn/uploads/2021/12/29/anh-nen-trai-sau-rieng-ngon-nhat_042722109.jpg',
    status: 'Hot',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P010',
    productName: 'Măng cụt',
    description: 'Măng cụt Bảo Lộc chua ngọt',
    price: 75000,
    stock: 100,
    origin: 'Việt Nam',
    weight: '1kg',
    imageUrl:
      'https://file.hstatic.net/1000377918/file/anh-trong-bai-viet_53b0060e71034684be74e4ee82f61d38.jpg',
    status: 'Sale',
    discountPercent: 5,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P011',
    productName: 'Lê Hàn Quốc',
    description: 'Lê vàng size lớn, cực giòn',
    price: 95000,
    stock: 45,
    origin: 'Hàn Quốc',
    weight: '800g',
    imageUrl:
      'https://cdn.abphotos.link/photos/resized/1000x/2023/02/10/1676023300_cQ7zP3eN9L0kjiAb_1676023568-phpqjcivy.png',
    status: 'normal',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P012',
    productName: 'Bơ sáp',
    description: 'Bơ sáp Đắk Lắk dẻo thơm',
    price: 45000,
    stock: 70,
    origin: 'Việt Nam',
    weight: '1kg',
    imageUrl:
      'https://4.bp.blogspot.com/-Ttjg783w8kI/VXp7Gdk210I/AAAAAAAAAgg/DwwyNL3_6mA/s1600/bo-sap-daklak-ngon.jpg',
    status: 'New',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P013',
    productName: 'Đào tiên',
    description: 'Đào tiên hồng hào, mọng nước',
    price: 110000,
    stock: 25,
    origin: 'Trung Quốc',
    weight: '1kg',
    imageUrl:
      'https://360fruit.vn/uploads/file/360%20fruit%20bai%20viet/dao-tuyet.jpg',
    status: 'Hot',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P014',
    productName: 'Thanh long',
    description: 'Thanh long ruột đỏ ngọt đậm',
    price: 30000,
    stock: 150,
    origin: 'Việt Nam',
    weight: '1kg',
    imageUrl:
      'https://tse1.mm.bing.net/th/id/OIP.QQTqgjhgzQ1WrV0fKpl29gHaD4?pid=Api&h=220&P=0',
    status: 'Sale',
    discountPercent: 15,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P015',
    productName: 'Kiwi vàng',
    description: 'Kiwi vàng Zespri giàu vitamin',
    price: 160000,
    stock: 60,
    origin: 'New Zealand',
    weight: '500g',
    imageUrl:
      'https://c.pxhere.com/photos/7f/b8/food_fruits_kiwis-1074480.jpg!d',
    status: 'New',
    discountPercent: 5,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P016',
    productName: 'Dưa hấu',
    description: 'Dưa hấu đỏ ngọt mát',
    price: 25000,
    stock: 100,
    origin: 'Việt Nam',
    weight: '2-4kg',
    imageUrl:
      'https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=800&q=80',
    status: 'Sale',
    discountPercent: 5,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P017',
    productName: 'Dứa (thơm)',
    description: 'Dứa chín vàng, thơm ngọt',
    price: 20000,
    stock: 120,
    origin: 'Việt Nam',
    weight: '1 trái',
    imageUrl:
      'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=800&q=80',
    status: 'New',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P018',
    productName: 'Ổi',
    description: 'Ổi giòn ngọt, ít hạt',
    price: 30000,
    stock: 90,
    origin: 'Việt Nam',
    weight: '1kg',
    imageUrl:
      'https://inkythuatso.com/uploads/thumbnails/800/2023/03/4-hinh-anh-qua-oi-inkythuatso-27-11-03-29.jpg',
    status: 'normal',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P019',
    productName: 'Chôm chôm',
    description: 'Chôm chôm tươi, ngọt thanh',
    price: 40000,
    stock: 80,
    origin: 'Việt Nam',
    weight: '1kg',
    imageUrl:
      'https://cayantrai.vn/wp-content/uploads/2025/03/chom-chom-thai-2.jpg',
    status: 'Hot',
    discountPercent: 10,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P020',
    productName: 'Nhãn lồng',
    description: 'Nhãn Hưng Yên thơm ngon',
    price: 55000,
    stock: 70,
    origin: 'Việt Nam',
    weight: '1kg',
    imageUrl:
      'https://danviet.ex-cdn.com/files/f1/upload/3-2015/images/2015-07-28/1438076053-cui3.jpg',
    status: 'Sale',
    discountPercent: 5,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P021',
    productName: 'Vải thiều',
    description: 'Vải thiều Bắc Giang',
    price: 60000,
    stock: 85,
    origin: 'Việt Nam',
    weight: '1kg',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9joWhl5tkRQJXjLDU4LadRHlWolWKfMuOEw&s',
    status: 'Hot',
    discountPercent: 10,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P022',
    productName: 'Lựu đỏ',
    description: 'Lựu đỏ mọng nước',
    price: 70000,
    stock: 60,
    origin: 'Trung Quốc',
    weight: '1kg',
    imageUrl:
      'https://suckhoedoisong.qltns.mediacdn.vn/Images/duylinh/2018/11/18/pomegranate_image_hrws.png',
    status: 'New',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P023',
    productName: 'Mận hậu',
    description: 'Mận hậu Sơn La chua ngọt',
    price: 50000,
    stock: 75,
    origin: 'Việt Nam',
    weight: '1kg',
    imageUrl:
      'https://binhdienonline.com/thumbs_size/product/2021_04/man-hau/[550x550-cr]man-bac-1_1.jpg',
    status: 'Sale',
    discountPercent: 5,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P024',
    productName: 'Dưa lưới',
    description: 'Dưa lưới ruột cam ngọt',
    price: 90000,
    stock: 40,
    origin: 'Việt Nam',
    weight: '1.5kg',
    imageUrl:
      'https://cdn.tgdd.vn/Files/2020/06/20/1264372/cong-dung-cua-dua-luoi-cac-loai-tren-thi-truong-v-11.jpg',
    status: 'Hot',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P025',
    productName: 'Cherry đỏ',
    description: 'Cherry Mỹ nhập khẩu',
    price: 220000,
    stock: 30,
    origin: 'Mỹ',
    weight: '500g',
    imageUrl:
      'https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&w=800&q=80',
    status: 'Hot',
    discountPercent: 5,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P026',
    productName: 'Nho đen',
    description: 'Nho đen không hạt',
    price: 85000,
    stock: 65,
    origin: 'Mỹ',
    weight: '500g',
    imageUrl:
      'https://traicaytonyteo.com/uploads/source/anh-web-ngoc/nho-den-khong-hat-my.jpg',
    status: 'New',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P027',
    productName: 'Táo xanh',
    description: 'Táo xanh giòn chua nhẹ',
    price: 50000,
    stock: 90,
    origin: 'Mỹ',
    weight: '1kg',
    imageUrl:
      'https://res.cloudinary.com/dxk6xlsre/image/upload/v1777634496/anhtaoxanh_b0zpnd.jpg',
    status: 'normal',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P028',
    productName: 'Dâu tằm',
    description: 'Dâu tằm tươi ngon',
    price: 60000,
    stock: 50,
    origin: 'Việt Nam',
    weight: '500g',
    imageUrl:
      'https://res.cloudinary.com/dxk6xlsre/image/upload/v1777634400/anhdautam_wir6n8.jpg',
    status: 'Sale',
    discountPercent: 5,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P029',
    productName: 'Sapoche',
    description: 'Sapoche chín mềm ngọt',
    price: 35000,
    stock: 70,
    origin: 'Việt Nam',
    weight: '1kg',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSd2cPhXKT1cG1KNkZ3n7O5EIi9pFkfHmOXw&s',
    status: 'normal',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
  {
    productId: 'P030',
    productName: 'Mít Thái',
    description: 'Mít Thái múi to, ngọt',
    price: 45000,
    stock: 55,
    origin: 'Việt Nam',
    weight: '2-3kg',
    imageUrl:
      'https://cafefcdn.com/203337114487263232/2022/3/25/photo-4-16481758595741567396634.jpg',
    status: 'Hot',
    discountPercent: 0,
    isActive: true,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  },
];

// ─── ORDERS ───────────────────────────────────────────────────────────────────

export const orders: Order[] = [
  {
    orderId: 1,
    orderCode: 'ORD000001',
    customerId: 'U002',
    orderDate: '2025-01-01T08:00:00.000Z',
    orderStatus: 'confirmed',
    totalAmount: 90000,
    paymentMethod: 'COD',
    paymentStatus: 'paid',
    fullName: 'Nguyen Van A',
    phone: '0987654321',
    address: '123 Le Loi',
    shippingMethod: null,
    note: 'Giao trong ngày',
  },
  {
    orderId: 2,
    orderCode: 'ORD000002',
    customerId: 'U003',
    orderDate: '2025-01-02T09:00:00.000Z',
    orderStatus: 'pending',
    totalAmount: 170000,
    paymentMethod: 'Online',
    paymentStatus: 'unpaid',
    fullName: 'Tran Thi B',
    phone: '0912345678',
    address: '456 Tran Hung Dao',
    shippingMethod: null,
    note: 'Giao sáng mai',
  },
  {
    orderId: 3,
    orderCode: 'ORD000003',
    customerId: 'U002',
    orderDate: '2025-01-05T10:30:00.000Z',
    orderStatus: 'completed',
    totalAmount: 195000,
    paymentMethod: 'Online',
    paymentStatus: 'paid',
    fullName: 'Nguyen Van A',
    phone: '0987654321',
    address: '123 Le Loi',
    shippingMethod: null,
    note: null,
  },
  {
    orderId: 4,
    orderCode: 'ORD000004',
    customerId: 'U003',
    orderDate: '2025-01-10T14:00:00.000Z',
    orderStatus: 'shipping',
    totalAmount: 135000,
    paymentMethod: 'COD',
    paymentStatus: 'unpaid',
    fullName: 'Tran Thi B',
    phone: '0912345678',
    address: '456 Tran Hung Dao',
    shippingMethod: null,
    note: 'Gọi trước khi giao',
  },
  {
    orderId: 5,
    orderCode: 'ORD000005',
    customerId: 'U002',
    orderDate: '2025-01-15T11:00:00.000Z',
    orderStatus: 'cancelled',
    totalAmount: 60000,
    paymentMethod: 'COD',
    paymentStatus: 'unpaid',
    fullName: 'Nguyen Van A',
    phone: '0987654321',
    address: '123 Le Loi',
    shippingMethod: null,
    note: null,
  },
];

// ─── ORDER ITEMS ──────────────────────────────────────────────────────────────

export const orderItems: OrderItem[] = [
  {
    orderItemId: 1,
    orderId: 1,
    productId: 'P001',
    quantity: 2,
    unitPrice: 45000,
    discount: 0,
    lineTotal: 90000,
  },
  {
    orderItemId: 2,
    orderId: 2,
    productId: 'P005',
    quantity: 1,
    unitPrice: 120000,
    discount: 0,
    lineTotal: 120000,
  },
  {
    orderItemId: 3,
    orderId: 2,
    productId: 'P006',
    quantity: 2,
    unitPrice: 25000,
    discount: 0,
    lineTotal: 50000,
  },
  {
    orderItemId: 4,
    orderId: 3,
    productId: 'P003',
    quantity: 3,
    unitPrice: 35000,
    discount: 0,
    lineTotal: 105000,
  },
  {
    orderItemId: 5,
    orderId: 3,
    productId: 'P002',
    quantity: 5,
    unitPrice: 18000,
    discount: 0,
    lineTotal: 90000,
  },
  {
    orderItemId: 6,
    orderId: 4,
    productId: 'P004',
    quantity: 1,
    unitPrice: 60000,
    discount: 0,
    lineTotal: 60000,
  },
  {
    orderItemId: 7,
    orderId: 4,
    productId: 'P010',
    quantity: 1,
    unitPrice: 75000,
    discount: 0,
    lineTotal: 75000,
  },
  {
    orderItemId: 8,
    orderId: 5,
    productId: 'P004',
    quantity: 1,
    unitPrice: 60000,
    discount: 0,
    lineTotal: 60000,
  },
];

// ─── CART ─────────────────────────────────────────────────────────────────────

export const cart: CartItem[] = [
  {
    cartId: 1,
    customerId: 'U002',
    productId: 'P001',
    quantity: 2,
    addedAt: '2025-01-01T07:00:00.000Z',
  },
  {
    cartId: 2,
    customerId: 'U002',
    productId: 'P003',
    quantity: 1,
    addedAt: '2025-01-01T07:05:00.000Z',
  },
  {
    cartId: 3,
    customerId: 'U003',
    productId: 'P005',
    quantity: 1,
    addedAt: '2025-01-02T08:00:00.000Z',
  },
];
