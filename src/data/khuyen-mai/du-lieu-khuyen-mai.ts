import { ANH_KHUYEN_MAI, type KhuyenMaiAnhKey } from './anh-khuyen-mai';

export type KhuyenMaiVoucher = {
  title: string;
  subtitle: string;
  code: string;
  palette: string;
};

export type KhuyenMaiSanPham = {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice: number;
  badge: 'Sale';
  imageKey: KhuyenMaiAnhKey;
};

export const KHUYEN_MAI_VOUCHERS: KhuyenMaiVoucher[] = [
  { title: 'Giảm 20.000đ', subtitle: 'Đơn từ 120.000đ', code: 'GIAM20K', palette: 'from-[#ffecc7] to-[#ffdba0]' },
  { title: 'Giảm 50.000đ', subtitle: 'Đơn từ 500.000đ', code: 'GIAM50K', palette: 'from-[#ffe4ea] to-[#ffd0d9]' },
  { title: 'Miễn phí vận chuyển', subtitle: 'Đơn từ 125.000đ', code: 'FREESHIP300', palette: 'from-[#e7f8df] to-[#d8efcf]' },
  { title: 'Giảm 15%', subtitle: 'Đơn hàng đầu tiên', code: 'WELCOME15', palette: 'from-[#fff1c9] to-[#ffe49b]' },
];

export const KHUYEN_MAI_SAN_PHAM: KhuyenMaiSanPham[] = [
  { id: '1', name: 'Táo Envy New Zealand', subtitle: 'Táo đỏ giòn ngọt, nhập khẩu tuyển chọn', price: 129000, originalPrice: 159000, badge: 'Sale', imageKey: 'taoEnvyNewZealand' },
  { id: '2', name: 'Chuối Cavendish', subtitle: 'Chuối vàng chín tự nhiên, vị ngọt dịu', price: 49000, originalPrice: 65000, badge: 'Sale', imageKey: 'chuoiCavendish' },
  { id: '3', name: 'Dâu Tây Đà Lạt', subtitle: 'Dâu tươi căng mọng, vị chua ngọt hài hòa', price: 139000, originalPrice: 179000, badge: 'Sale', imageKey: 'dauTayDaLat' },
  { id: '4', name: 'Cam Navel Úc', subtitle: 'Cam mọng nước, thơm ngọt, giàu vitamin C', price: 95000, originalPrice: 118000, badge: 'Sale', imageKey: 'camNavelUc' },
  { id: '5', name: 'Xoài Cát Hòa Lộc', subtitle: 'Xoài chín thơm, thịt dày và ngọt đậm', price: 79000, originalPrice: 99000, badge: 'Sale', imageKey: 'xoaiCatHoaLoc' },
  { id: '6', name: 'Nho Xanh Không Hạt', subtitle: 'Nho giòn ngọt, không hạt, dễ dùng', price: 149000, originalPrice: 185000, badge: 'Sale', imageKey: 'nhoXanhKhongHat' },
  { id: '7', name: 'Dứa Mật', subtitle: 'Dứa thơm đậm, vị ngọt thanh tự nhiên', price: 45000, originalPrice: 59000, badge: 'Sale', imageKey: 'duaMat' },
  { id: '8', name: 'Thanh Long Ruột Đỏ', subtitle: 'Thanh long tươi, ruột đỏ đẹp mắt', price: 52000, originalPrice: 69000, badge: 'Sale', imageKey: 'thanhLongRuotDo' },
  { id: '9', name: 'Lê Hàn Quốc', subtitle: 'Lê giòn mát, vị thanh nhẹ dễ ăn', price: 119000, originalPrice: 145000, badge: 'Sale', imageKey: 'leHanQuoc' },
  { id: '10', name: 'Kiwi Xanh', subtitle: 'Kiwi chua ngọt cân bằng, giàu chất xơ', price: 99000, originalPrice: 129000, badge: 'Sale', imageKey: 'kiwiXanh' },
  { id: '11', name: 'Kiwi Vàng New Zealand', subtitle: 'Kiwi vàng mọng nước, vị ngọt đậm', price: 129000, originalPrice: 165000, badge: 'Sale', imageKey: 'kiwiVangNewZealand' },
  { id: '12', name: 'Việt Quất Canada', subtitle: 'Quả mọng tươi, giàu chất chống oxy hóa', price: 155000, originalPrice: 189000, badge: 'Sale', imageKey: 'vietQuatCanada' },
  { id: '13', name: 'Lê Nam Phi', subtitle: 'Lê giòn ngọt, hậu vị thanh mát', price: 105000, originalPrice: 129000, badge: 'Sale', imageKey: 'leNamPhi' },
  { id: '14', name: 'Cam Cara Úc', subtitle: 'Cam ruột đỏ tự nhiên, thơm ngọt dịu', price: 98000, originalPrice: 122000, badge: 'Sale', imageKey: 'camCaraUc' },
  { id: '15', name: 'Cherry Úc', subtitle: 'Cherry giòn ngọt, trái to đều đẹp', price: 179000, originalPrice: 219000, badge: 'Sale', imageKey: 'cherryUc' },
  { id: '16', name: 'Mận Đỏ Chile', subtitle: 'Mận đỏ tươi, vị chua ngọt cân bằng', price: 115000, originalPrice: 145000, badge: 'Sale', imageKey: 'manDoChile' },
  { id: '17', name: 'Đào Vàng Hàn Quốc', subtitle: 'Đào vàng thơm dịu, thịt mềm mọng', price: 135000, originalPrice: 169000, badge: 'Sale', imageKey: 'daoVangHanQuoc' },
];

export { ANH_KHUYEN_MAI };