export const ANH_SAN_PHAM = {
  taoMyDo: 'https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?auto=format&fit=crop&w=800&q=80',
  camNavel: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=800&q=80',
  chuoiChinVang: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80',
  vietQuatMy: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=800&q=80',
  dauTayDo: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80',
  nhoXanhKhongHat: 'https://blog.onelife.vn/wp-content/uploads/2023/12/deca668b-nho-xanh-khong-hat-gia-bao-nhieu-kingfoodmart-2.png',
  duaVang: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=800&q=80',
  xoaiCatHoaLoc: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80',
  

  sauRiengRi6: 'https://product.hstatic.net/200000157781/product/sau_rieng_ri6_977b4b436948421fabd583bbd83f2fb8_1024x1024.png',
  buoiDaXanh: 'https://cafedidong.vn/wp-content/uploads/2019/01/CAFEDIDONG-BUOI-DA-XANH-RUOT-TRANG-3.jpg',
  cherryMy: 'https://tamfruit.vn/wp-content/uploads/2023/12/cherry-my-1.jpg',
  vietQuat: 'https://media.cooky.vn/images/blog-2016/qua-viet-quat-la-gi-nhung-cong-dung-cua-viet-quat-ma-co-the-ban-chua-biet-1(1).jpg',
  mangCut: 'https://inkythuatso.com/uploads/thumbnails/800/2023/03/4-hinh-anh-qua-mang-cut-inkythuatso-22-09-41-08.jpg',
  chomChom: 'https://goodprice.vn/files/imgdetail/02fa210d5ba802ad48665cca69fef942.jpg',
  vaiThieu: 'https://vanhoavaphattrien.vn/uploads/images/2021/10/09/vai-thieu-1633778167.png',
  duaHauKhongHat: 'https://images.pexels.com/photos/1313267/pexels-photo-1313267.jpeg?auto=compress&cs=tinysrgb&w=1200',
  duDuChin: 'https://thuthuatnhanh.com/wp-content/uploads/2021/12/Hinh-anh-qua-Du-Du-dep-bat-mat-hap-dan-nhat-4.jpg',
  luuDoAiCap: 'https://traicayxanh.vn/wp-content/uploads/2024/08/Luu-do-Ai-Cap.jpg',
  boSap: 'https://images.pexels.com/photos/557659/pexels-photo-557659.jpeg?auto=compress&cs=tinysrgb&w=1200',
  mitThai: 'https://salt.tikicdn.com/cache/w1200/ts/product/e2/ec/94/92824fb46f18feeb365289a783326fba.jpg',
  naDai: 'https://cayantraidetrong.com/wp-content/uploads/2021/06/cay-mang-cau-ta-5.jpg',
  daoHong: 'https://images.pexels.com/photos/1268122/pexels-photo-1268122.jpeg?auto=compress&cs=tinysrgb&w=1200',
  chanhDay: 'https://media.cooky.vn/images/blog-2016/bat-mi-cong-dung-lam-dep-toan-dien-cua-chanh-day-1.jpg',
  nhoMauDon: 'https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg?auto=compress&cs=tinysrgb&w=1200',
  camVangUc: 'https://images.pexels.com/photos/161559/background-bitter-breakfast-bright-161559.jpeg?auto=compress&cs=tinysrgb&w=1200',
  duaLuoi: 'https://cdn.tgdd.vn/Files/2020/06/20/1264372/cong-dung-cua-dua-luoi-cac-loai-tren-thi-truong-v-11.jpg',
  manCauXiem: 'https://matongtaynguyen.net/wp-content/uploads/2020/12/tac-dung-cua-mang-cau-xiem.jpg',
  dauTayMy: 'https://images.pexels.com/photos/89778/strawberries-frisch-ripe-sweet-89778.jpeg?auto=compress&cs=tinysrgb&w=1200',
  taoFujiNhat: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=1200',
  nhoXanhUc: 'https://suckhoedoisong.qltns.mediacdn.vn/324455921873985536/2021/10/21/nho-xanh-co-tac-dung-gi-2-1634814274704674814457.jpg',
} as const;

export type AnhSanPhamKey = keyof typeof ANH_SAN_PHAM;

export function layAnhSanPham(key: AnhSanPhamKey): string {
  return ANH_SAN_PHAM[key];
}