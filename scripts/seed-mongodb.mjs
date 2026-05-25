/**
 * Seed toàn bộ dữ liệu mockData.ts vào MongoDB
 * Chạy: node scripts/seed-mongodb.mjs
 */

import mongoose from 'mongoose';

const MONGODB_URI = 'mongodb://localhost:27017/freshfruit';

// ─── Schemas ─────────────────────────────────────────────────────────────────

const UserSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  fullName: { type: String, default: null },
  phone: { type: String, default: null },
  address: { type: String, default: null },
  city: { type: String, default: null },
  district: { type: String, default: null },
  ward: { type: String, default: null },
  role: { type: String, enum: ['admin', 'customer'], default: 'customer' },
  isActive: { type: Boolean, default: true },
  createdAt: String,
  updatedAt: String,
}, { timestamps: false, collection: 'users' });

const ProductSchema = new mongoose.Schema({
  productId: { type: String, required: true, unique: true },
  productName: { type: String, required: true },
  description: { type: String, default: null },
  price: Number,
  stock: { type: Number, default: 0 },
  origin: { type: String, default: null },
  weight: { type: String, default: null },
  imageUrl: { type: String, default: null },
  status: { type: String, enum: ['Hot', 'Sale', 'New', 'normal'], default: 'normal' },
  discountPercent: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  createdAt: String,
  updatedAt: String,
}, { timestamps: false, collection: 'products' });

const OrderItemSchema = new mongoose.Schema({
  orderItemId: Number,
  orderId: Number,
  productId: String,
  quantity: Number,
  unitPrice: Number,
  discount: Number,
  lineTotal: Number,
}, { _id: false });

const OrderSchema = new mongoose.Schema({
  orderId: { type: Number, required: true, unique: true },
  orderCode: { type: String, default: '' },
  customerId: String,
  orderDate: { type: Date, required: true },
  orderStatus: { type: String, enum: ['pending', 'confirmed', 'shipping', 'completed', 'cancelled'], default: 'pending' },
  totalAmount: Number,
  paymentMethod: { type: String, default: null },
  paymentStatus: { type: String, default: 'unpaid' },
  fullName: { type: String, default: null },
  phone: { type: String, default: null },
  address: { type: String, default: null },
  shippingMethod: { type: String, default: null },
  note: { type: String, default: null },
  items: { type: [OrderItemSchema], default: [] },
  createdAt: { type: Date },
  updatedAt: { type: Date },
}, { timestamps: false, collection: 'orders' });

const User = mongoose.model('User', UserSchema);
const Product = mongoose.model('Product', ProductSchema);
const Order = mongoose.model('Order', OrderSchema);

// ─── USERS (12 người dùng) ────────────────────────────────────────────────────

const users = [
  { id: 'U001', email: 'admin@freshfruit.com', password: 'admin123', fullName: 'Admin FreshFruit', phone: '0123456789', address: '1 Admin St', city: 'Hanoi', district: 'Hoan Kiem', ward: '', role: 'admin', isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { id: 'U002', email: 'nguyenvana@example.com', password: 'user123', fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi', city: 'Ho Chi Minh', district: 'District 1', ward: 'Ward 1', role: 'customer', isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { id: 'U003', email: 'tranthib@example.com', password: 'user123', fullName: 'Tran Thi B', phone: '0912345678', address: '456 Tran Hung Dao', city: 'Da Nang', district: 'Hai Chau', ward: 'Ward 2', role: 'customer', isActive: true, createdAt: '2025-01-05T00:00:00.000Z', updatedAt: '2025-01-05T00:00:00.000Z' },
  { id: 'U004', email: 'lethanhc@example.com', password: 'user123', fullName: 'Le Thanh C', phone: '0934567890', address: '789 Nguyen Hue', city: 'Ho Chi Minh', district: 'District 3', ward: 'Ward 5', role: 'customer', isActive: true, createdAt: '2025-01-08T00:00:00.000Z', updatedAt: '2025-01-08T00:00:00.000Z' },
  { id: 'U005', email: 'phunghuong@example.com', password: 'user123', fullName: 'Phung Huong', phone: '0945678901', address: '321 Tran Phu', city: 'Hai Phong', district: 'Hong Bang', ward: 'Ward 10', role: 'customer', isActive: true, createdAt: '2025-01-10T00:00:00.000Z', updatedAt: '2025-01-10T00:00:00.000Z' },
  { id: 'U006', email: 'duongtram@example.com', password: 'user123', fullName: 'Duong Tram', phone: '0956789012', address: '654 Hai Ba Trung', city: 'Ha Noi', district: 'Ba Dinh', ward: 'Ward 3', role: 'customer', isActive: true, createdAt: '2025-01-12T00:00:00.000Z', updatedAt: '2025-01-12T00:00:00.000Z' },
  { id: 'U007', email: 'hoangtu@example.com', password: 'user123', fullName: 'Hoang Tu', phone: '0967890123', address: '987 Ly Thuong Kiet', city: 'Can Tho', district: 'Ninh Kieu', ward: 'Ward 1', role: 'customer', isActive: true, createdAt: '2025-01-15T00:00:00.000Z', updatedAt: '2025-01-15T00:00:00.000Z' },
  { id: 'U008', email: 'nguyenmai@example.com', password: 'user123', fullName: 'Nguyen Mai', phone: '0978901234', address: '147 Nguyen Trai', city: 'Ho Chi Minh', district: 'District 5', ward: 'Ward 14', role: 'customer', isActive: true, createdAt: '2025-01-18T00:00:00.000Z', updatedAt: '2025-01-18T00:00:00.000Z' },
  { id: 'U009', email: 'tranquan@example.com', password: 'user123', fullName: 'Tran Quan', phone: '0989012345', address: '258 Ly Tu Trong', city: 'Binh Duong', district: 'Thu Dau Mot', ward: 'Ward 2', role: 'customer', isActive: true, createdAt: '2025-01-20T00:00:00.000Z', updatedAt: '2025-01-20T00:00:00.000Z' },
  { id: 'U010', email: 'vokim@example.com', password: 'user123', fullName: 'Vo Kim', phone: '0990123456', address: '369 Mac Thi Buoi', city: 'Da Lat', district: 'Duc Trong', ward: 'Ward 8', role: 'customer', isActive: true, createdAt: '2025-01-22T00:00:00.000Z', updatedAt: '2025-01-22T00:00:00.000Z' },
  { id: 'U011', email: 'dinhlong@example.com', password: 'user123', fullName: 'Dinh Long', phone: '0901234567', address: '741 Ton That Thuyet', city: 'Ha Noi', district: 'Cau Giay', ward: 'Ward 15', role: 'customer', isActive: true, createdAt: '2025-01-25T00:00:00.000Z', updatedAt: '2025-01-25T00:00:00.000Z' },
  { id: 'U012', email: 'tangphuong@example.com', password: 'user123', fullName: 'Tang Phuong', phone: '0912345670', address: '852 Nguyen Co Thach', city: 'HCMC', district: 'District 2', ward: 'Ward 20', role: 'customer', isActive: true, createdAt: '2025-01-28T00:00:00.000Z', updatedAt: '2025-01-28T00:00:00.000Z' },
];

// ─── PRODUCTS (30 sản phẩm) ───────────────────────────────────────────────────

const products = [
  { productId: 'P001', productName: 'Táo đỏ New Zealand', description: 'Những quả táo đỏ nhập khẩu từ New Zealand sở hữu lớp vỏ căng bóng, màu sắc đỏ sẫm bắt mắt. Khi thưởng thức, bạn sẽ cảm nhận được độ giòn tan cùng vị ngọt đậm đà, mọng nước. Đây là nguồn cung cấp chất xơ và vitamin C dồi dào, giúp tăng cường hệ miễn dịch và làm đẹp da.', price: 45000, stock: 120, origin: 'New Zealand', weight: '1kg', imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.w7ph8HRdI4pi-2_utOHNpQHaGU?pid=Api&h=220&P=0', status: 'Sale', discountPercent: 10, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P002', productName: 'Chuối tiêu chín cây', description: 'Chuối tiêu được thu hoạch khi vừa chín tới, giữ được hương thơm nồng nàn và vị ngọt thanh đặc trưng. Thịt chuối dẻo, mịn, chứa nhiều kali và năng lượng tự nhiên, cực kỳ phù hợp cho những người tập luyện thể thao hoặc dùng làm bữa sáng nhanh gọn, bổ dưỡng.', price: 18000, stock: 200, origin: 'Việt Nam', weight: '2-3kg', imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.1CHYBLG9h72Y4KXlh-um-QHaEu?pid=Api&h=220&P=0', status: 'New', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P003', productName: 'Cam sành loại 1', description: 'Cam sành được tuyển chọn từ những vùng trồng nổi tiếng, quả to, vỏ mỏng và cực kỳ mọng nước. Vị cam chua ngọt hài hòa, thơm nồng, là nguyên liệu hoàn hảo để pha chế nước cam ép thanh mát, giúp bổ sung tức thì vitamin C và khoáng chất cho cả gia đình.', price: 35000, stock: 90, origin: 'Việt Nam', weight: '1kg', imageUrl: 'https://fresco.vn/public/upload/product/cam-sanh-loai-2-kg-H99WFTzMfg.jpg', status: 'Sale', discountPercent: 5, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P004', productName: 'Xoài cát Hòa Lộc', description: 'Được mệnh danh là "vua của các loại xoài", xoài cát Hòa Lộc có hình dáng thuôn dài, khi chín vỏ màu vàng chanh, thịt xoài vàng ươm, không xơ và cực kỳ mịn. Hương thơm của xoài cát rất nồng nàn và quý phái, để lại dư vị ngọt lịm khó quên sau mỗi lần thưởng thức.', price: 60000, stock: 60, origin: 'Việt Nam', weight: '1-2kg', imageUrl: 'https://cdn.tgdd.vn/Products/Images/8788/222842/bhx/xoai-cat-hoa-loc-chin-tui-1kg-1-3-trai-202211171439042124.jpg', status: 'Hot', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P005', productName: 'Dâu tây Hàn Quốc', description: 'Những trái dâu tây nhập khẩu trực tiếp từ Hàn Quốc luôn nổi tiếng với kích thước đồng đều, màu đỏ thẫm rực rỡ và hương thơm quyến rũ lạ thường. Thịt dâu mềm, mọng nước, mang vị ngọt thanh tao, chứa hàm lượng chất chống oxy hóa cực cao giúp giữ gìn nét thanh xuân.', price: 120000, stock: 40, origin: 'Hàn Quốc', weight: '500g', imageUrl: 'https://res.cloudinary.com/dxk6xlsre/image/upload/v1777524115/dautay_mecn9z.jpg', status: 'New', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P006', productName: 'Dừa xiêm Bến Tre', description: 'Dừa xiêm xanh Bến Tre là thức uống giải nhiệt tuyệt vời từ thiên nhiên. Nước dừa có vị ngọt thanh khiết, chứa nhiều điện giải tự nhiên giúp bù nước hiệu quả. Gáo dừa được gọt sạch sẽ, tinh tế, vừa đảm bảo vệ sinh vừa mang lại sự tiện lợi cho người sử dụng.', price: 25000, stock: 150, origin: 'Bến Tre', weight: '1 trái', imageUrl: 'https://res.cloudinary.com/dxk6xlsre/image/upload/v1777524262/duatuoi_ilxomo.png', status: 'normal', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P007', productName: 'Nho Mẫu Đơn (Shine Muscat)', description: 'Nho Mẫu Đơn thượng hạng từ Nhật Bản gây ấn tượng bởi những chùm nho xanh mướt, trái to tròn đều và không hạt. Lớp vỏ mỏng giòn sần sật bao bọc phần thịt quả mọng nước với hương vị ngọt lịm đặc trưng, phảng phất mùi thơm quý phái của hoa cỏ và kẹo ngọt.', price: 550000, stock: 30, origin: 'Nhật Bản', weight: '500g', imageUrl: 'https://product.hstatic.net/200000423303/product/nho_mau_don_han_quoc_f5a8965f1ce2426d9d50c15b7636d6fc_large.png', status: 'Hot', discountPercent: 10, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P008', productName: 'Việt quất tươi Mỹ', description: 'Những quả việt quất tươi được nhập khẩu từ Mỹ, có màu tím đen đặc trưng và lớp phấn trắng phủ bên ngoài chứng minh độ tươi mới. Việt quất có vị chua ngọt nhẹ nhàng, là loại "siêu thực phẩm" tốt cho não bộ, giúp cải thiện trí nhớ và bảo vệ thị lực hiệu quả.', price: 85000, stock: 80, origin: 'Mỹ', weight: '125g', imageUrl: 'https://csfood.vn/wp-content/uploads/2019/05/Vi%E1%BB%87t-qu%E1%BB%91c.png', status: 'New', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P009', productName: 'Sầu riêng Ri6', description: 'Sầu riêng Ri6 vùng Tây Nam Bộ luôn chiếm trọn trái tim người sành ăn bởi cơm sầu vàng ươm, hạt lép và vị béo ngậy tan chảy. Hương thơm nồng nàn đặc trưng của sầu riêng Ri6 là sự hòa quyện tinh tế giữa độ ngọt đậm và vị béo như kem bơ, không hề gây ngán.', price: 150000, stock: 50, origin: 'Việt Nam', weight: '2-3kg', imageUrl: 'https://img5.thuthuatphanmem.vn/uploads/2021/12/29/anh-nen-trai-sau-rieng-ngon-nhat_042722109.jpg', status: 'Hot', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P010', productName: 'Măng cụt Bảo Lộc', description: 'Được mệnh danh là "nữ hoàng của các loại trái cây", măng cụt Bảo Lộc có lớp vỏ tím sẫm dày dặn bao bọc những múi trắng tinh khôi như tuyết. Vị măng cụt là sự kết hợp hoàn hảo giữa chua nhẹ và ngọt thanh, mang lại cảm giác vô cùng sảng khoái và sang trọng.', price: 75000, stock: 100, origin: 'Việt Nam', weight: '1kg', imageUrl: 'https://file.hstatic.net/1000377918/file/anh-trong-bai-viet_53b0060e71034684be74e4ee82f61d38.jpg', status: 'Sale', discountPercent: 5, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P011', productName: 'Lê vàng Hàn Quốc', description: 'Trái lê vàng size lớn với lớp vỏ mỏng, thịt trắng tinh khiết và cực kỳ giòn tan. Mỗi miếng lê đều chứa đựng lượng nước dồi dào, vị ngọt mát dịu, giúp giải tỏa cơn khát và thanh lọc cơ thể rất tốt, đặc biệt là trong những ngày thời tiết hanh khô.', price: 95000, stock: 45, origin: 'Hàn Quốc', weight: '800g', imageUrl: 'https://cdn.abphotos.link/photos/resized/1000x/2023/02/10/1676023300_cQ7zP3eN9L0kjiAb_1676023568-phpqjcivy.png', status: 'normal', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P012', productName: 'Bơ sáp Đắk Lắk', description: 'Bơ sáp Đắk Lắk trứ danh với cơm bơ vàng óng như mỡ gà, dẻo quánh và béo ngậy. Đây là nguồn cung cấp chất béo lành mạnh, vitamin E và axit folic tuyệt vời. Bơ có thể dùng ăn trực tiếp kèm một ít đường/sữa hoặc làm sinh tố bổ dưỡng cho mọi lứa tuổi.', price: 45000, stock: 70, origin: 'Việt Nam', weight: '1kg', imageUrl: 'https://4.bp.blogspot.com/-Ttjg783w8kI/VXp7Gdk210I/AAAAAAAAAgg/DwwyNL3_6mA/s1600/bo-sap-daklak-ngon.jpg', status: 'New', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P013', productName: 'Đào tiên hồng', description: 'Đào tiên sở hữu vẻ ngoài xinh xắn với lớp vỏ mịn như nhung và sắc hồng hào quyến rũ. Khi ăn, bạn sẽ cảm nhận được hương thơm dịu nhẹ lan tỏa, thịt đào mềm mịn, mọng nước và có vị ngọt thanh rất đặc biệt, gợi nhớ đến những khu vườn trái cây vùng ôn đới.', price: 110000, stock: 25, origin: 'Trung Quốc', weight: '1kg', imageUrl: 'https://360fruit.vn/uploads/file/360%20fruit%20bai%20viet/dao-tuyet.jpg', status: 'Hot', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P014', productName: 'Thanh long ruột đỏ', description: 'Thanh long ruột đỏ không chỉ bắt mắt với màu sắc tím hồng rực rỡ mà còn có vị ngọt đậm hơn hẳn loại ruột trắng thông thường. Chứa hàm lượng chất chống oxy hóa Lycopene cao, loại quả này giúp tăng cường sức khỏe tim mạch và nuôi dưỡng làn da khỏe mạnh từ bên trong.', price: 30000, stock: 150, origin: 'Việt Nam', weight: '1kg', imageUrl: 'https://tse1.mm.bing.net/th/id/OIP.QQTqgjhgzQ1WrV0fKpl29gHaD4?pid=Api&h=220&P=0', status: 'Sale', discountPercent: 15, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P015', productName: 'Kiwi vàng Zespri', description: 'Kiwi vàng Zespri từ New Zealand là biểu tượng của sức khỏe với lớp vỏ nhẵn mịn và thịt quả vàng óng. Vị kiwi vàng ngọt ngào pha chút vị chua dịu nhiệt đới, chứa hàm lượng Vitamin C cao gấp nhiều lần cam, giúp bạn duy trì năng lượng và sức sống suốt cả ngày dài.', price: 160000, stock: 60, origin: 'New Zealand', weight: '500g', imageUrl: 'https://c.pxhere.com/photos/7f/b8/food_fruits_kiwis-1074480.jpg!d', status: 'New', discountPercent: 5, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P016', productName: 'Dưa hấu Long An', description: 'Những quả dưa hấu được chọn lọc kỹ lưỡng, vỏ mỏng xanh mướt và ruột đỏ tươi, mọng nước. Vị dưa ngọt mát, tan nhanh trong miệng, là giải pháp tuyệt vời để giải khát trong mùa hè. Sản phẩm luôn tươi mới, đảm bảo độ giòn và ngọt tự nhiên nhất.', price: 25000, stock: 100, origin: 'Việt Nam', weight: '2-4kg', imageUrl: 'https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=800&q=80', status: 'Sale', discountPercent: 5, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P017', productName: 'Dứa mật chín vàng', description: 'Dứa mật khi chín tỏa hương thơm nồng nàn khắp không gian. Thịt dứa màu vàng đậm, mọng nước, vị ngọt lịm không hề gây rát lưỡi. Bạn có thể dùng trực tiếp hoặc ép lấy nước, làm salad để bổ sung thêm enzyme bromelain giúp hỗ trợ tiêu hóa hiệu quả.', price: 20000, stock: 120, origin: 'Việt Nam', weight: '1 trái', imageUrl: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=800&q=80', status: 'New', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P018', productName: 'Ổi nữ hoàng', description: 'Ổi nữ hoàng là giống ổi có độ giòn vượt trội, vị ngọt thanh và rất ít hạt. Vỏ ổi màu xanh nhạt bắt mắt, thịt quả dày và thơm. Đây là loại trái cây cực kỳ giàu Vitamin C và chất xơ, giúp ổn định đường huyết và tăng cường sức đề kháng cho cơ thể.', price: 30000, stock: 90, origin: 'Việt Nam', weight: '1kg', imageUrl: 'https://inkythuatso.com/uploads/thumbnails/800/2023/03/4-hinh-anh-qua-oi-inkythuatso-27-11-03-29.jpg', status: 'normal', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P019', productName: 'Chôm chôm Thái', description: 'Chôm chôm Thái với đặc điểm trái to, gai ngắn và râu xanh. Điểm cộng lớn nhất là phần thịt quả rất dày, trắng trong, dai giòn và tróc hạt hoàn toàn. Vị ngọt lịm, đậm đà của chôm chôm Thái chắc chắn sẽ làm hài lòng những khách hàng khó tính nhất.', price: 40000, stock: 80, origin: 'Việt Nam', weight: '1kg', imageUrl: 'https://cayantrai.vn/wp-content/uploads/2025/03/chom-chom-thai-2.jpg', status: 'Hot', discountPercent: 10, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P020', productName: 'Nhãn lồng Hưng Yên', description: 'Đặc sản nhãn lồng Hưng Yên nổi tiếng khắp cả nước với cùi dày, khô, màu trắng ngà. Khi ăn, nhãn có độ giòn rau ráo, vị ngọt thanh đậm đà tan tỏa cùng hương thơm đặc trưng tinh tế. Đây là món quà quý giá của thiên nhiên ban tặng cho vùng đất phù sa.', price: 55000, stock: 70, origin: 'Việt Nam', weight: '1kg', imageUrl: 'https://danviet.ex-cdn.com/files/f1/upload/3-2015/images/2015-07-28/1438076053-cui3.jpg', status: 'Sale', discountPercent: 5, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P021', productName: 'Vải thiều Lục Ngạn', description: 'Vải thiều Lục Ngạn có đặc điểm vỏ mỏng, màu đỏ thẫm khi chín. Cùi vải trắng muốt, mọng nước, hạt cực nhỏ (có quả hạt tiêu). Vị ngọt của vải thiều rất thanh và không hề gắt, mang lại cảm giác mát lành và hương thơm quyến rũ khó loại vải nào sánh kịp.', price: 60000, stock: 85, origin: 'Việt Nam', weight: '1kg', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9joWhl5tkRQJXjLDU4LadRHlWolWKfMuOEw&s', status: 'Hot', discountPercent: 10, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P022', productName: 'Lựu đỏ Thái Lan', description: 'Lựu đỏ có hạt mọng nước, màu đỏ rực rỡ như những viên ngọc ruby. Vị lựu ngọt thanh, dịu mát, chứa rất nhiều polyphenol giúp trẻ hóa làn da và tốt cho sức khỏe tim mạch. Lựu được đóng gói cẩn thận, đảm bảo độ tươi mới khi đến tay khách hàng.', price: 70000, stock: 60, origin: 'Trung Quốc', weight: '1kg', imageUrl: 'https://suckhoedoisong.qltns.mediacdn.vn/Images/duylinh/2018/11/18/pomegranate_image_hrws.png', status: 'New', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P023', productName: 'Mận hậu Sơn La', description: 'Mận hậu là đặc sản của vùng núi cao Sơn La, có lớp vỏ màu tím thẫm phủ phấn trắng. Thịt mận đỏ tươi, vị chua chua ngọt ngọt kích thích vị giác, giòn tan khi nhai. Đây là thức quà mùa hè được mong đợi nhất, thường được chấm kèm muối ớt để tăng thêm vị ngon.', price: 50000, stock: 75, origin: 'Việt Nam', weight: '1kg', imageUrl: 'https://binhdienonline.com/thumbs_size/product/2021_04/man-hau/[550x550-cr]man-bac-1_1.jpg', status: 'Sale', discountPercent: 5, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P024', productName: 'Dưa lưới Huỳnh Long', description: 'Dưa lưới Huỳnh Long có vỏ vàng óng, vân lưới dày và nổi bật. Thịt dưa màu cam rực rỡ, giòn nhẹ và có độ ngọt sâu (brix cao). Hương thơm của dưa lưới rất sang trọng, thường được dùng làm quà biếu hoặc tráng miệng trong các bữa tiệc cao cấp.', price: 90000, stock: 40, origin: 'Việt Nam', weight: '1.5kg', imageUrl: 'https://cdn.tgdd.vn/Files/2020/06/20/1264372/cong-dung-cua-dua-luoi-cac-loai-tren-thi-truong-v-11.jpg', status: 'Hot', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P025', productName: 'Cherry đỏ Mỹ', description: 'Cherry đỏ Mỹ loại 1 được vận chuyển bằng đường hàng không để giữ trọn vẹn độ tươi mới. Trái cherry to, chắc quả, có màu đỏ sẫm bóng bẩy. Vị cherry ngọt đậm, mọng nước, là biểu tượng của sự đẳng cấp và là nguồn cung cấp sắt, chất chống oxy hóa tuyệt vời.', price: 220000, stock: 30, origin: 'Mỹ', weight: '500g', imageUrl: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&w=800&q=80', status: 'Hot', discountPercent: 5, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P026', productName: 'Nho đen không hạt Mỹ', description: 'Nho đen không hạt Mỹ có hình dáng thuôn dài, vỏ mỏng màu đen sẫm. Thịt nho chắc, vị ngọt thanh mát, không hề chát. Nho đen chứa nhiều hoạt chất resveratrol giúp bảo vệ hệ tim mạch và tăng cường tuần hoàn máu, rất tốt cho sức khỏe người già và trẻ nhỏ.', price: 85000, stock: 65, origin: 'Mỹ', weight: '500g', imageUrl: 'https://traicaytonyteo.com/uploads/source/anh-web-ngoc/nho-den-khong-hat-my.jpg', status: 'New', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P027', productName: 'Táo xanh Mỹ (Granny Smith)', description: 'Táo xanh Granny Smith từ Mỹ nổi tiếng với độ giòn tan và vị chua nhẹ vô cùng sảng khoái. Vỏ táo màu xanh lá mướt mắt, thịt táo trắng thơm. Đây là lựa chọn hoàn hảo cho những ai thích vị trái cây tươi mát, hoặc dùng để chế biến salad, bánh táo nướng thơm lừng.', price: 50000, stock: 90, origin: 'Mỹ', weight: '1kg', imageUrl: 'https://res.cloudinary.com/dxk6xlsre/image/upload/v1777634496/anhtaoxanh_b0zpnd.jpg', status: 'normal', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P028', productName: 'Dâu tằm tươi Đà Lạt', description: 'Dâu tằm được thu hoạch từ những vườn dâu sạch tại Đà Lạt, quả mọng nước và có màu đen tím huyền bí khi chín. Dâu tằm có vị chua ngọt thanh khiết, chứa nhiều vitamin K và sắt. Sản phẩm rất phù hợp để làm siro, mứt dâu hoặc ăn kèm với sữa chua.', price: 60000, stock: 50, origin: 'Việt Nam', weight: '500g', imageUrl: 'https://res.cloudinary.com/dxk6xlsre/image/upload/v1777634400/anhdautam_wir6n8.jpg', status: 'Sale', discountPercent: 5, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P029', productName: 'Sapoche (Hồng xiêm)', description: 'Sapoche khi chín có thịt quả màu nâu đỏ, mịn màng và có vị ngọt lịm như mật hoa. Hương thơm của sapoche rất đặc biệt, thoang thoảng mùi nhựa thơm dịu. Đây là loại trái cây giàu năng lượng, chất xơ và khoáng chất, rất tốt cho hệ tiêu hóa của trẻ em.', price: 35000, stock: 70, origin: 'Việt Nam', weight: '1kg', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSd2cPhXKT1cG1KNkZ3n7O5EIi9pFkfHmOXw&s', status: 'normal', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
  { productId: 'P030', productName: 'Mít Thái múi vàng', description: 'Mít Thái siêu sớm nổi bật với múi mít to, màu vàng đậm, thịt mít dày và cực kỳ giòn. Vị mít ngọt lịm tan chảy cùng hương thơm nồng nàn lan tỏa. Sản phẩm được bóc sẵn hoặc để nguyên quả tùy theo yêu cầu, đảm bảo giữ nguyên độ tươi và vị ngon tự nhiên.', price: 45000, stock: 55, origin: 'Việt Nam', weight: '2-3kg', imageUrl: 'https://cafefcdn.com/203337114487263232/2022/3/25/photo-4-16481758595741567396634.jpg', status: 'Hot', discountPercent: 0, isActive: true, createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-01T00:00:00.000Z' },
];

// ─── ORDER ITEMS (gom theo orderId) ──────────────────────────────────────────

const allOrderItems = [
  { orderItemId: 1, orderId: 1, productId: 'P001', quantity: 2, unitPrice: 45000, discount: 0, lineTotal: 90000 },
  { orderItemId: 2, orderId: 1, productId: 'P002', quantity: 2, unitPrice: 45000, discount: 0, lineTotal: 90000 },
  { orderItemId: 3, orderId: 2, productId: 'P005', quantity: 1, unitPrice: 120000, discount: 0, lineTotal: 120000 },
  { orderItemId: 4, orderId: 2, productId: 'P006', quantity: 3, unitPrice: 25000, discount: 0, lineTotal: 75000 },
  { orderItemId: 5, orderId: 2, productId: 'P003', quantity: 1, unitPrice: 35000, discount: 0, lineTotal: 35000 },
  { orderItemId: 6, orderId: 3, productId: 'P003', quantity: 3, unitPrice: 35000, discount: 0, lineTotal: 105000 },
  { orderItemId: 7, orderId: 3, productId: 'P002', quantity: 5, unitPrice: 18000, discount: 0, lineTotal: 90000 },
  { orderItemId: 8, orderId: 4, productId: 'P004', quantity: 1, unitPrice: 60000, discount: 0, lineTotal: 60000 },
  { orderItemId: 9, orderId: 4, productId: 'P010', quantity: 1, unitPrice: 75000, discount: 0, lineTotal: 75000 },
  { orderItemId: 10, orderId: 4, productId: 'P001', quantity: 1, unitPrice: 45000, discount: 0, lineTotal: 45000 },
  { orderItemId: 11, orderId: 5, productId: 'P004', quantity: 1, unitPrice: 60000, discount: 0, lineTotal: 60000 },
  { orderItemId: 12, orderId: 6, productId: 'P007', quantity: 1, unitPrice: 550000, discount: 50000, lineTotal: 500000 },
  { orderItemId: 13, orderId: 7, productId: 'P009', quantity: 1, unitPrice: 150000, discount: 25000, lineTotal: 125000 },
  { orderItemId: 14, orderId: 8, productId: 'P008', quantity: 2, unitPrice: 85000, discount: 25000, lineTotal: 145000 },
  { orderItemId: 15, orderId: 8, productId: 'P006', quantity: 1, unitPrice: 25000, discount: 0, lineTotal: 25000 },
  { orderItemId: 16, orderId: 8, productId: 'P002', quantity: 3, unitPrice: 18000, discount: 0, lineTotal: 45000 },
  { orderItemId: 17, orderId: 9, productId: 'P004', quantity: 2, unitPrice: 60000, discount: 0, lineTotal: 120000 },
  { orderItemId: 18, orderId: 9, productId: 'P010', quantity: 1, unitPrice: 75000, discount: 0, lineTotal: 75000 },
  { orderItemId: 19, orderId: 9, productId: 'P003', quantity: 1, unitPrice: 35000, discount: 0, lineTotal: 35000 },
  { orderItemId: 20, orderId: 9, productId: 'P001', quantity: 2, unitPrice: 45000, discount: 0, lineTotal: 90000 },
  { orderItemId: 21, orderId: 10, productId: 'P005', quantity: 1, unitPrice: 120000, discount: 0, lineTotal: 120000 },
  { orderItemId: 22, orderId: 10, productId: 'P006', quantity: 1, unitPrice: 25000, discount: 0, lineTotal: 25000 },
  { orderItemId: 23, orderId: 10, productId: 'P002', quantity: 1, unitPrice: 18000, discount: 0, lineTotal: 18000 },
  { orderItemId: 24, orderId: 11, productId: 'P009', quantity: 1, unitPrice: 150000, discount: 0, lineTotal: 150000 },
  { orderItemId: 25, orderId: 11, productId: 'P001', quantity: 1, unitPrice: 45000, discount: 0, lineTotal: 45000 },
  { orderItemId: 26, orderId: 11, productId: 'P002', quantity: 2, unitPrice: 18000, discount: 0, lineTotal: 36000 },
  { orderItemId: 27, orderId: 12, productId: 'P012', quantity: 2, unitPrice: 45000, discount: 0, lineTotal: 90000 },
  { orderItemId: 28, orderId: 12, productId: 'P010', quantity: 1, unitPrice: 75000, discount: 0, lineTotal: 75000 },
  { orderItemId: 29, orderId: 12, productId: 'P003', quantity: 1, unitPrice: 35000, discount: 0, lineTotal: 35000 },
  { orderItemId: 30, orderId: 12, productId: 'P008', quantity: 1, unitPrice: 85000, discount: 0, lineTotal: 85000 },
  { orderItemId: 31, orderId: 13, productId: 'P001', quantity: 2, unitPrice: 45000, discount: 0, lineTotal: 90000 },
  { orderItemId: 32, orderId: 14, productId: 'P007', quantity: 1, unitPrice: 550000, discount: 100000, lineTotal: 450000 },
  { orderItemId: 33, orderId: 14, productId: 'P005', quantity: 1, unitPrice: 120000, discount: 30000, lineTotal: 90000 },
  { orderItemId: 34, orderId: 14, productId: 'P002', quantity: 1, unitPrice: 18000, discount: 0, lineTotal: 18000 },
  { orderItemId: 35, orderId: 15, productId: 'P004', quantity: 1, unitPrice: 60000, discount: 0, lineTotal: 60000 },
  { orderItemId: 36, orderId: 15, productId: 'P006', quantity: 2, unitPrice: 25000, discount: 0, lineTotal: 50000 },
  { orderItemId: 37, orderId: 15, productId: 'P002', quantity: 2, unitPrice: 18000, discount: 0, lineTotal: 36000 },
  { orderItemId: 38, orderId: 16, productId: 'P009', quantity: 1, unitPrice: 150000, discount: 0, lineTotal: 150000 },
  { orderItemId: 39, orderId: 16, productId: 'P006', quantity: 2, unitPrice: 25000, discount: 0, lineTotal: 50000 },
  { orderItemId: 40, orderId: 16, productId: 'P008', quantity: 1, unitPrice: 85000, discount: 0, lineTotal: 85000 },
  { orderItemId: 41, orderId: 17, productId: 'P010', quantity: 1, unitPrice: 75000, discount: 0, lineTotal: 75000 },
  { orderItemId: 42, orderId: 17, productId: 'P003', quantity: 2, unitPrice: 35000, discount: 0, lineTotal: 70000 },
  { orderItemId: 43, orderId: 17, productId: 'P001', quantity: 2, unitPrice: 45000, discount: 0, lineTotal: 90000 },
  { orderItemId: 44, orderId: 17, productId: 'P002', quantity: 1, unitPrice: 18000, discount: 0, lineTotal: 18000 },
  { orderItemId: 45, orderId: 18, productId: 'P004', quantity: 2, unitPrice: 60000, discount: 0, lineTotal: 120000 },
  { orderItemId: 46, orderId: 18, productId: 'P006', quantity: 1, unitPrice: 25000, discount: 0, lineTotal: 25000 },
  { orderItemId: 47, orderId: 18, productId: 'P002', quantity: 2, unitPrice: 18000, discount: 0, lineTotal: 36000 },
  { orderItemId: 48, orderId: 18, productId: 'P015', quantity: 1, unitPrice: 160000, discount: 8000, lineTotal: 152000 },
  { orderItemId: 49, orderId: 19, productId: 'P013', quantity: 1, unitPrice: 110000, discount: 0, lineTotal: 110000 },
  { orderItemId: 50, orderId: 19, productId: 'P004', quantity: 1, unitPrice: 60000, discount: 0, lineTotal: 60000 },
  { orderItemId: 51, orderId: 19, productId: 'P010', quantity: 1, unitPrice: 75000, discount: 0, lineTotal: 75000 },
  { orderItemId: 52, orderId: 19, productId: 'P001', quantity: 1, unitPrice: 45000, discount: 0, lineTotal: 45000 },
  { orderItemId: 53, orderId: 19, productId: 'P002', quantity: 2, unitPrice: 18000, discount: 0, lineTotal: 36000 },
  { orderItemId: 54, orderId: 19, productId: 'P006', quantity: 1, unitPrice: 25000, discount: 0, lineTotal: 25000 },
  { orderItemId: 55, orderId: 20, productId: 'P007', quantity: 1, unitPrice: 550000, discount: 110000, lineTotal: 440000 },
  { orderItemId: 56, orderId: 20, productId: 'P001', quantity: 1, unitPrice: 45000, discount: 0, lineTotal: 45000 },
  { orderItemId: 57, orderId: 20, productId: 'P002', quantity: 1, unitPrice: 18000, discount: 0, lineTotal: 18000 },
  { orderItemId: 58, orderId: 20, productId: 'P006', quantity: 1, unitPrice: 25000, discount: 0, lineTotal: 25000 },
  { orderItemId: 59, orderId: 20, productId: 'P003', quantity: 1, unitPrice: 35000, discount: 0, lineTotal: 35000 },
  { orderItemId: 60, orderId: 20, productId: 'P008', quantity: 1, unitPrice: 85000, discount: 0, lineTotal: 85000 },
  { orderItemId: 61, orderId: 21, productId: 'P009', quantity: 1, unitPrice: 150000, discount: 0, lineTotal: 150000 },
  { orderItemId: 62, orderId: 21, productId: 'P001', quantity: 1, unitPrice: 45000, discount: 0, lineTotal: 45000 },
  { orderItemId: 63, orderId: 21, productId: 'P002', quantity: 1, unitPrice: 18000, discount: 0, lineTotal: 18000 },
  { orderItemId: 64, orderId: 21, productId: 'P006', quantity: 1, unitPrice: 25000, discount: 0, lineTotal: 25000 },
  { orderItemId: 65, orderId: 21, productId: 'P003', quantity: 1, unitPrice: 35000, discount: 0, lineTotal: 35000 },
  { orderItemId: 66, orderId: 21, productId: 'P008', quantity: 1, unitPrice: 85000, discount: 0, lineTotal: 85000 },
  { orderItemId: 67, orderId: 21, productId: 'P004', quantity: 1, unitPrice: 60000, discount: 0, lineTotal: 60000 },
  { orderItemId: 68, orderId: 22, productId: 'P010', quantity: 1, unitPrice: 75000, discount: 0, lineTotal: 75000 },
  { orderItemId: 69, orderId: 22, productId: 'P003', quantity: 2, unitPrice: 35000, discount: 0, lineTotal: 70000 },
  { orderItemId: 70, orderId: 22, productId: 'P001', quantity: 2, unitPrice: 45000, discount: 0, lineTotal: 90000 },
  { orderItemId: 71, orderId: 22, productId: 'P002', quantity: 2, unitPrice: 18000, discount: 0, lineTotal: 36000 },
  { orderItemId: 72, orderId: 22, productId: 'P006', quantity: 1, unitPrice: 25000, discount: 0, lineTotal: 25000 },
  { orderItemId: 73, orderId: 23, productId: 'P004', quantity: 1, unitPrice: 60000, discount: 0, lineTotal: 60000 },
  { orderItemId: 74, orderId: 23, productId: 'P006', quantity: 1, unitPrice: 25000, discount: 0, lineTotal: 25000 },
  { orderItemId: 75, orderId: 23, productId: 'P002', quantity: 2, unitPrice: 18000, discount: 0, lineTotal: 36000 },
  { orderItemId: 76, orderId: 23, productId: 'P008', quantity: 1, unitPrice: 85000, discount: 0, lineTotal: 85000 },
  { orderItemId: 77, orderId: 24, productId: 'P005', quantity: 1, unitPrice: 120000, discount: 0, lineTotal: 120000 },
  { orderItemId: 78, orderId: 24, productId: 'P002', quantity: 2, unitPrice: 18000, discount: 0, lineTotal: 36000 },
  { orderItemId: 79, orderId: 24, productId: 'P006', quantity: 1, unitPrice: 25000, discount: 0, lineTotal: 25000 },
  { orderItemId: 80, orderId: 24, productId: 'P004', quantity: 1, unitPrice: 60000, discount: 0, lineTotal: 60000 },
  { orderItemId: 81, orderId: 25, productId: 'P025', quantity: 1, unitPrice: 220000, discount: 11000, lineTotal: 209000 },
  { orderItemId: 82, orderId: 25, productId: 'P011', quantity: 1, unitPrice: 95000, discount: 0, lineTotal: 95000 },
  { orderItemId: 83, orderId: 25, productId: 'P019', quantity: 1, unitPrice: 40000, discount: 4000, lineTotal: 36000 },
  { orderItemId: 84, orderId: 26, productId: 'P005', quantity: 1, unitPrice: 120000, discount: 0, lineTotal: 120000 },
  { orderItemId: 85, orderId: 26, productId: 'P022', quantity: 1, unitPrice: 70000, discount: 0, lineTotal: 70000 },
  { orderItemId: 86, orderId: 26, productId: 'P028', quantity: 1, unitPrice: 60000, discount: 3000, lineTotal: 57000 },
  { orderItemId: 87, orderId: 26, productId: 'P017', quantity: 1, unitPrice: 20000, discount: 0, lineTotal: 20000 },
  { orderItemId: 88, orderId: 27, productId: 'P007', quantity: 1, unitPrice: 550000, discount: 55000, lineTotal: 495000 },
  { orderItemId: 89, orderId: 27, productId: 'P015', quantity: 1, unitPrice: 160000, discount: 8000, lineTotal: 152000 },
  { orderItemId: 90, orderId: 27, productId: 'P024', quantity: 1, unitPrice: 90000, discount: 0, lineTotal: 90000 },
];

// ─── ORDERS (27 đơn hàng, gắn items và timestamps đầy đủ) ────────────────────

// Helper: tạo Date từ chuỗi giờ Việt Nam (UTC+7) → lưu vào MongoDB dưới dạng UTC
function d(iso) { return new Date(iso); }

const orderData = [
  { orderId: 1,  orderCode: 'ORD000001', customerId: 'U002', orderDate: d('2026-05-01T08:07:23.000+07:00'), orderStatus: 'completed', totalAmount: 180000, paymentMethod: 'COD',    paymentStatus: 'paid',   fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: null,       note: 'Giao trong ngày' },
  { orderId: 2,  orderCode: 'ORD000002', customerId: 'U003', orderDate: d('2026-05-01T09:34:51.000+07:00'), orderStatus: 'completed', totalAmount: 270000, paymentMethod: 'Online',  paymentStatus: 'paid',   fullName: 'Tran Thi B',   phone: '0912345678', address: '456 Tran Hung Dao', shippingMethod: null,       note: 'Giao sáng mai' },
  { orderId: 3,  orderCode: 'ORD000003', customerId: 'U002', orderDate: d('2026-05-02T10:22:08.000+07:00'), orderStatus: 'completed', totalAmount: 195000, paymentMethod: 'Online',  paymentStatus: 'paid',   fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: null,       note: null },
  { orderId: 4,  orderCode: 'ORD000004', customerId: 'U003', orderDate: d('2026-05-02T14:11:47.000+07:00'), orderStatus: 'completed', totalAmount: 245000, paymentMethod: 'COD',    paymentStatus: 'paid',   fullName: 'Tran Thi B',   phone: '0912345678', address: '456 Tran Hung Dao', shippingMethod: null,       note: 'Gọi trước khi giao' },
  { orderId: 5,  orderCode: 'ORD000005', customerId: 'U002', orderDate: d('2026-05-03T11:03:29.000+07:00'), orderStatus: 'cancelled', totalAmount: 60000,  paymentMethod: 'COD',    paymentStatus: 'unpaid', fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: null,       note: null },
  { orderId: 6,  orderCode: 'ORD000006', customerId: 'U003', orderDate: d('2026-05-03T15:18:55.000+07:00'), orderStatus: 'completed', totalAmount: 340000, paymentMethod: 'Online',  paymentStatus: 'paid',   fullName: 'Tran Thi B',   phone: '0912345678', address: '456 Tran Hung Dao', shippingMethod: null,       note: null },
  { orderId: 7,  orderCode: 'ORD000007', customerId: 'U002', orderDate: d('2026-05-04T08:47:12.000+07:00'), orderStatus: 'shipping',  totalAmount: 125000, paymentMethod: 'COD',    paymentStatus: 'unpaid', fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: null,       note: null },
  { orderId: 8,  orderCode: 'ORD000008', customerId: 'U003', orderDate: d('2026-05-04T11:56:34.000+07:00'), orderStatus: 'confirmed', totalAmount: 215000, paymentMethod: 'Online',  paymentStatus: 'paid',   fullName: 'Tran Thi B',   phone: '0912345678', address: '456 Tran Hung Dao', shippingMethod: null,       note: null },
  { orderId: 9,  orderCode: 'ORD000009', customerId: 'U002', orderDate: d('2026-05-05T09:14:41.000+07:00'), orderStatus: 'completed', totalAmount: 300000, paymentMethod: 'COD',    paymentStatus: 'paid',   fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: null,       note: null },
  { orderId: 10, orderCode: 'ORD000010', customerId: 'U003', orderDate: d('2026-05-05T13:38:07.000+07:00'), orderStatus: 'pending',   totalAmount: 155000, paymentMethod: 'Online',  paymentStatus: 'unpaid', fullName: 'Tran Thi B',   phone: '0912345678', address: '456 Tran Hung Dao', shippingMethod: null,       note: null },
  { orderId: 11, orderCode: 'ORD000011', customerId: 'U002', orderDate: d('2026-05-06T10:52:19.000+07:00'), orderStatus: 'completed', totalAmount: 225000, paymentMethod: 'Online',  paymentStatus: 'paid',   fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: null,       note: null },
  { orderId: 12, orderCode: 'ORD000012', customerId: 'U003', orderDate: d('2026-05-06T14:27:44.000+07:00'), orderStatus: 'shipping',  totalAmount: 280000, paymentMethod: 'COD',    paymentStatus: 'paid',   fullName: 'Tran Thi B',   phone: '0912345678', address: '456 Tran Hung Dao', shippingMethod: null,       note: null },
  { orderId: 13, orderCode: 'ORD000013', customerId: 'U002', orderDate: d('2026-05-07T08:31:56.000+07:00'), orderStatus: 'cancelled', totalAmount: 90000,  paymentMethod: 'COD',    paymentStatus: 'unpaid', fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: null,       note: null },
  { orderId: 14, orderCode: 'ORD000014', customerId: 'U003', orderDate: d('2026-05-07T11:13:28.000+07:00'), orderStatus: 'completed', totalAmount: 320000, paymentMethod: 'Online',  paymentStatus: 'paid',   fullName: 'Tran Thi B',   phone: '0912345678', address: '456 Tran Hung Dao', shippingMethod: null,       note: null },
  { orderId: 15, orderCode: 'ORD000015', customerId: 'U002', orderDate: d('2026-05-08T09:43:05.000+07:00'), orderStatus: 'completed', totalAmount: 165000, paymentMethod: 'COD',    paymentStatus: 'paid',   fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: null,       note: null },
  { orderId: 16, orderCode: 'ORD000016', customerId: 'U003', orderDate: d('2026-05-08T13:22:33.000+07:00'), orderStatus: 'pending',   totalAmount: 275000, paymentMethod: 'Online',  paymentStatus: 'unpaid', fullName: 'Tran Thi B',   phone: '0912345678', address: '456 Tran Hung Dao', shippingMethod: null,       note: null },
  { orderId: 17, orderCode: 'ORD000017', customerId: 'U002', orderDate: d('2026-05-09T09:58:17.000+07:00'), orderStatus: 'completed', totalAmount: 240000, paymentMethod: 'Online',  paymentStatus: 'paid',   fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: null,       note: null },
  { orderId: 18, orderCode: 'ORD000018', customerId: 'U003', orderDate: d('2026-05-09T15:29:42.000+07:00'), orderStatus: 'shipping',  totalAmount: 195000, paymentMethod: 'COD',    paymentStatus: 'paid',   fullName: 'Tran Thi B',   phone: '0912345678', address: '456 Tran Hung Dao', shippingMethod: null,       note: null },
  { orderId: 19, orderCode: 'ORD000019', customerId: 'U002', orderDate: d('2026-05-10T08:16:04.000+07:00'), orderStatus: 'completed', totalAmount: 310000, paymentMethod: 'COD',    paymentStatus: 'paid',   fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: null,       note: null },
  { orderId: 20, orderCode: 'ORD000020', customerId: 'U003', orderDate: d('2026-05-10T12:44:38.000+07:00'), orderStatus: 'confirmed', totalAmount: 220000, paymentMethod: 'Online',  paymentStatus: 'paid',   fullName: 'Tran Thi B',   phone: '0912345678', address: '456 Tran Hung Dao', shippingMethod: null,       note: null },
  { orderId: 21, orderCode: 'ORD000021', customerId: 'U002', orderDate: d('2026-05-11T09:28:51.000+07:00'), orderStatus: 'completed', totalAmount: 185000, paymentMethod: 'Online',  paymentStatus: 'paid',   fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: null,       note: null },
  { orderId: 22, orderCode: 'ORD000022', customerId: 'U003', orderDate: d('2026-05-11T14:05:22.000+07:00'), orderStatus: 'completed', totalAmount: 295000, paymentMethod: 'COD',    paymentStatus: 'paid',   fullName: 'Tran Thi B',   phone: '0912345678', address: '456 Tran Hung Dao', shippingMethod: null,       note: null },
  { orderId: 23, orderCode: 'ORD000023', customerId: 'U002', orderDate: d('2026-05-12T07:59:47.000+07:00'), orderStatus: 'pending',   totalAmount: 140000, paymentMethod: 'Online',  paymentStatus: 'unpaid', fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: null,       note: null },
  { orderId: 24, orderCode: 'ORD000024', customerId: 'U003', orderDate: d('2026-05-12T10:19:13.000+07:00'), orderStatus: 'confirmed', totalAmount: 205000, paymentMethod: 'COD',    paymentStatus: 'paid',   fullName: 'Tran Thi B',   phone: '0912345678', address: '456 Tran Hung Dao', shippingMethod: null,       note: null },
  { orderId: 25, orderCode: 'ORD000025', customerId: 'U002', orderDate: d('2026-05-13T08:32:09.000+07:00'), orderStatus: 'completed', totalAmount: 330000, paymentMethod: 'Online',  paymentStatus: 'paid',   fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: 'express',  note: null },
  { orderId: 26, orderCode: 'ORD000026', customerId: 'U002', orderDate: d('2026-05-13T15:04:56.000+07:00'), orderStatus: 'shipping',  totalAmount: 275000, paymentMethod: 'COD',    paymentStatus: 'unpaid', fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: 'standard', note: 'Giao buổi chiều' },
  { orderId: 27, orderCode: 'ORD000027', customerId: 'U002', orderDate: d('2026-05-14T09:01:33.000+07:00'), orderStatus: 'completed', totalAmount: 550000, paymentMethod: 'Online',  paymentStatus: 'paid',   fullName: 'Nguyen Van A', phone: '0987654321', address: '123 Le Loi',        shippingMethod: 'express',  note: null },
];

// Gắn items + createdAt/updatedAt vào từng order
const orders = orderData.map(order => ({
  ...order,
  createdAt: order.orderDate,
  updatedAt: order.orderDate,
  items: allOrderItems.filter(item => item.orderId === order.orderId),
}));

// ─── Run seed ─────────────────────────────────────────────────────────────────

async function seed() {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(MONGODB_URI);
  console.log('Connected!\n');

  await User.deleteMany({});
  await Product.deleteMany({});
  await Order.deleteMany({});
  console.log('Cleared old data.\n');

  await User.insertMany(users);
  console.log(`✓ Inserted ${users.length} users`);

  await Product.insertMany(products);
  console.log(`✓ Inserted ${products.length} products`);

  await Order.insertMany(orders);
  const totalItems = allOrderItems.length;
  console.log(`✓ Inserted ${orders.length} orders (with ${totalItems} order items embedded)`);

  console.log('\nSeed completed! Refresh MongoDB Compass để kiểm tra.');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
