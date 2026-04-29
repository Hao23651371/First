export interface CustomerDetail {
  id: string;
  customerCode: string;
  avatar: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  joinYear: number;
  activities: Array<{
    name: string;
    status: 'completed' | 'pending';
    date: string;
  }>;
}

export function taoMaKhachHang(id: string): string {
  return `KH${String(Number(id)).padStart(4, '0')}`;
}

export const customersDetailList: CustomerDetail[] = [
  {
    id: '1',
    customerCode: 'KH0001',
    avatar: '👩',
    name: 'Nguyễn Thị Thay',
    email: 'thuy.ng@usedemail.com',
    phone: '0908 123 456',
    address: 'Lầu 12, Bitexco, Q.1, TP. Hồ Chí Minh',
    joinYear: 2022,
    activities: [
      {
        name: 'Đặt hàng - 2 gói hàng',
        status: 'completed',
        date: '2 ngày trước',
      },
      {
        name: 'Nhận cước hàng Vàng',
        status: 'pending',
        date: 'Gần đây',
      },
    ],
  },
  {
    id: '2',
    customerCode: 'KH0002',
    avatar: '👨',
    name: 'Trần Quốc Huy',
    email: 'huy.tran@email.com',
    phone: '0912 345 678',
    address: '123 Nguyễn Huệ, Q. 1, TP. Hồ Chí Minh',
    joinYear: 2023,
    activities: [
      {
        name: 'Đặt hàng - 1 gói hàng',
        status: 'completed',
        date: '5 ngày trước',
      },
      {
        name: 'Đánh giá sản phẩm 5 sao',
        status: 'completed',
        date: '3 ngày trước',
      },
    ],
  },
  {
    id: '3',
    customerCode: 'KH0003',
    avatar: '👩',
    name: 'Lê Thị Lan Anh',
    email: 'lana.le@email.com',
    phone: '0909 876 543',
    address: '456 Tôn Đức Thắng, Q. 1, TP. Hồ Chí Minh',
    joinYear: 2021,
    activities: [
      {
        name: 'Đặt hàng - 3 gói hàng',
        status: 'completed',
        date: '1 ngày trước',
      },
      {
        name: 'Nhận cước hàng Vàng',
        status: 'pending',
        date: 'Gần đây',
      },
      {
        name: 'Phương thức thanh toán: Thẻ tín dụng',
        status: 'completed',
        date: '1 tuần trước',
      },
    ],
  },
  {
    id: '4',
    customerCode: 'KH0004',
    avatar: '👨',
    name: 'Phạm Minh Anh',
    email: 'anh.pham@email.com',
    phone: '0905 123 789',
    address: '789 Đinh Tiên Hoàng, Q. 1, TP. Hồ Chí Minh',
    joinYear: 2020,
    activities: [
      {
        name: 'Đặt hàng - 5 gói hàng',
        status: 'completed',
        date: 'Hôm qua',
      },
      {
        name: 'Nhận cước hàng Vàng',
        status: 'completed',
        date: '2 ngày trước',
      },
      {
        name: 'Đánh giá sản phẩm 5 sao',
        status: 'completed',
        date: '2 ngày trước',
      },
      {
        name: 'Cập nhật thông tin cá nhân',
        status: 'completed',
        date: '1 tuần trước',
      },
    ],
  },
  {
    id: '5',
    customerCode: 'KH0005',
    avatar: '👩',
    name: 'Đặng Thùy Trang',
    email: 'trang.dang@email.com',
    phone: '0903 222 889',
    address: '88 Võ Văn Tần, Q. 3, TP. Hồ Chí Minh',
    joinYear: 2024,
    activities: [
      {
        name: 'Đặt hàng - 2 gói hàng',
        status: 'completed',
        date: '3 ngày trước',
      },
      {
        name: 'Thêm địa chỉ giao hàng mới',
        status: 'completed',
        date: '5 ngày trước',
      },
    ],
  },
  {
    id: '6',
    customerCode: 'KH0006',
    avatar: '👨',
    name: 'Nguyễn Văn A',
    email: 'a.nguyen@email.com',
    phone: '0914 567 890',
    address: '321 Lê Lợi, Q. 1, TP. Hồ Chí Minh',
    joinYear: 2025,
    activities: [
      {
        name: 'Đặt hàng - 1 gói hàng',
        status: 'pending',
        date: 'Hôm nay',
      },
      {
        name: 'Chờ xác nhận thanh toán',
        status: 'pending',
        date: 'Gần đây',
      },
    ],
  },
  {
    id: '7',
    customerCode: 'KH0007',
    avatar: '👩',
    name: 'Trần Thị B',
    email: 'b.tran@email.com',
    phone: '0916 789 012',
    address: '654 Trần Hưng Đạo, Q. 5, TP. Hồ Chí Minh',
    joinYear: 2025,
    activities: [
      {
        name: 'Đặt hàng - 3 gói hàng',
        status: 'pending',
        date: '1 ngày trước',
      },
      {
        name: 'Đang chờ giao hàng',
        status: 'pending',
        date: 'Gần đây',
      },
    ],
  },
];
