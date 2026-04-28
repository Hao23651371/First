export const ANH_KHUYEN_MAI = {
  taoEnvyNewZealand: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=1200&q=80',
  chuoiCavendish: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=1200&q=80',
  dauTayDaLat: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=1200&q=80',
  camNavelUc: 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=1200&q=80',
  xoaiCatHoaLoc: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=1200&q=80',
  nhoXanhKhongHat: 'https://product.hstatic.net/200000423303/product/nho_xanh_khong_hat__non-gmo__-_500g_b19ad79e912744ebab047545baac117a.png',
  duaMat: 'https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?auto=format&fit=crop&w=1200&q=80',
  thanhLongRuotDo: 'https://tse4.mm.bing.net/th/id/OIP.ahjFAeS0hTbO7DEszB-fKwHaE6?pid=Api&h=220&P=0',
  leHanQuoc: 'https://tse1.mm.bing.net/th/id/OIP.jWpHl0mIdo7u2KLjnTQz4QHaFN?pid=Api&h=220&P=0',
  kiwiXanh: 'https://tse4.mm.bing.net/th/id/OIP.ZBZEn6EatB6YnYmmVW9I0wHaHa?pid=Api&h=220&P=0',
  heroOrange: 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=1200&q=80',
  heroMain: 'https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?auto=format&fit=crop&w=1200&q=80',
  heroKiwi: 'https://tse4.mm.bing.net/th/id/OIP.ZBZEn6EatB6YnYmmVW9I0wHaHa?pid=Api&h=220&P=0',
  heroWatermelon: 'https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?auto=format&fit=crop&w=1200&q=80',
  heroPineapple: 'https://images.unsplash.com/photo-1599599810694-1a62b8b80f73?auto=format&fit=crop&w=1200&q=80',
  heroGrapes: 'https://product.hstatic.net/200000423303/product/nho_xanh_khong_hat__non-gmo__-_500g_b19ad79e912744ebab047545baac117a.png',



 


//thêm lần 1 tại trang khuyến mãi
kiwiVangNewZealand: 'https://traicaytonyteo.com/uploads/source/kiwi-vang-3.jpg',
vietQuatCanada: 'https://medlatec.vn/media/3933/content/20221027_viet-quat-2.jpg',
leNamPhi: 'https://images.pexels.com/photos/568471/pexels-photo-568471.jpeg?auto=compress&cs=tinysrgb&w=1200',
camCaraUc: 'https://images.pexels.com/photos/161559/background-bitter-breakfast-bright-161559.jpeg?auto=compress&cs=tinysrgb&w=1200',
cherryUc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX5Js6qTGkih7ZI7ucEr0IPHceXDYZcCIBgg&s',
manDoChile: 'https://images.pexels.com/photos/248440/pexels-photo-248440.jpeg?auto=compress&cs=tinysrgb&w=1200',
daoVangHanQuoc: 'https://cdn.shopify.com/s/files/1/0563/5745/4002/products/dao-vang-uc.png?v=1624288472',

} as const;

export type KhuyenMaiAnhKey = keyof typeof ANH_KHUYEN_MAI;

export function layAnhKhuyenMai(key: KhuyenMaiAnhKey): string {
  return ANH_KHUYEN_MAI[key];
}