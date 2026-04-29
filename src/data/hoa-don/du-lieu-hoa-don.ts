import { layAnhSanPham, type AnhSanPhamKey } from '@/data/san-pham/anh-san-pham';
import { SAN_PHAM_MOCK } from '@/data/san-pham/du-lieu-san-pham';
import { taoMaKhachHang } from '@/data/khach_hang_chi_tiet';
import type { Order, OrderItem } from '@/types/order';

type OrderSeedItem = Omit<OrderItem, 'lineTotal'>;

function taoDongHang(item: OrderSeedItem): OrderItem {
  return {
    ...item,
    lineTotal: item.quantity * item.unitPrice,
  };
}

function taoMaDon(createdAt: string, sequence: number): string {
  const [year, month, day] = createdAt.split('-');
  return `MD${day}${month}${year}${String(sequence).padStart(4, '0')}`;
}

const orders: Order[] = [
  {
    id: '1',
    code: taoMaDon('2026-04-28', 1),
    userId: '4',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('4'),
      name: 'Phạm Minh Anh',
      email: 'anh.pham@email.com',
      phone: '0905 123 789',
      address: '789 Đinh Tiên Hoàng, Q. 1, TP. Hồ Chí Minh',
      avatar: '👨',
    },
    items: [
      taoDongHang({ productId: '9', productName: 'Sầu Riêng Ri6', quantity: 3, unitPrice: 145000, imageKey: 'sauRiengRi6' }),
      taoDongHang({ productId: '8', productName: 'Xoài Cát Hòa Lộc', quantity: 5, unitPrice: 80000, imageKey: 'xoaiCatHoaLoc' }),
      taoDongHang({ productId: '10', productName: 'Bưởi Da Xanh', quantity: 2, unitPrice: 69000, imageKey: 'buoiDaXanh' }),
    ],
    subtotal: 1089000,
    shippingFee: 25000,
    discount: 50000,
    total: 1064000,
    status: 'completed',
    createdAt: '2026-04-28',
    paidAt: '2026-04-28',
    deliveredAt: '2026-04-29',
  },
  {
    id: '2',
    code: taoMaDon('2026-04-16', 2),
    userId: '4',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('4'),
      name: 'Phạm Minh Anh',
      email: 'anh.pham@email.com',
      phone: '0905 123 789',
      address: '789 Đinh Tiên Hoàng, Q. 1, TP. Hồ Chí Minh',
      avatar: '👨',
    },
    items: [
      taoDongHang({ productId: '11', productName: 'Cherry Mỹ', quantity: 4, unitPrice: 149000, imageKey: 'cherryMy' }),
      taoDongHang({ productId: '15', productName: 'Vải Thiều', quantity: 2, unitPrice: 89000, imageKey: 'vaiThieu' }),
    ],
    subtotal: 774000,
    shippingFee: 25000,
    discount: 0,
    total: 799000,
    status: 'completed',
    createdAt: '2026-04-16',
    paidAt: '2026-04-16',
    deliveredAt: '2026-04-18',
  },
  {
    id: '3',
    code: taoMaDon('2026-04-08', 3),
    userId: '4',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('4'),
      name: 'Phạm Minh Anh',
      email: 'anh.pham@email.com',
      phone: '0905 123 789',
      address: '789 Đinh Tiên Hoàng, Q. 1, TP. Hồ Chí Minh',
      avatar: '👨',
    },
    items: [
      taoDongHang({ productId: '5', productName: 'Dâu Tây Đỏ', quantity: 6, unitPrice: 80000, imageKey: 'dauTayDo' }),
      taoDongHang({ productId: '12', productName: 'Việt Quất', quantity: 3, unitPrice: 139000, imageKey: 'vietQuat' }),
    ],
    subtotal: 1057000,
    shippingFee: 25000,
    discount: 0,
    total: 1082000,
    status: 'pending',
    createdAt: '2026-04-08',
  },
  {
    id: '4',
    code: taoMaDon('2026-04-24', 4),
    userId: '2',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('2'),
      name: 'Trần Quốc Huy',
      email: 'huy.tran@email.com',
      phone: '0912 345 678',
      address: '123 Nguyễn Huệ, Q. 1, TP. Hồ Chí Minh',
      avatar: '👨',
    },
    items: [
      taoDongHang({ productId: '1', productName: 'Táo Mỹ Đỏ', quantity: 2, unitPrice: 45000, imageKey: 'taoMyDo' }),
      taoDongHang({ productId: '2', productName: 'Cam Navel', quantity: 6, unitPrice: 54000, imageKey: 'camNavel' }),
      taoDongHang({ productId: '7', productName: 'Dứa Vàng', quantity: 5, unitPrice: 35000, imageKey: 'duaVang' }),
    ],
    subtotal: 575000,
    shippingFee: 25000,
    discount: 0,
    total: 600000,
    status: 'completed',
    createdAt: '2026-04-24',
    paidAt: '2026-04-24',
    deliveredAt: '2026-04-25',
  },
  {
    id: '5',
    code: taoMaDon('2026-04-20', 5),
    userId: '2',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('2'),
      name: 'Trần Quốc Huy',
      email: 'huy.tran@email.com',
      phone: '0912 345 678',
      address: '123 Nguyễn Huệ, Q. 1, TP. Hồ Chí Minh',
      avatar: '👨',
    },
    items: [
      taoDongHang({ productId: '10', productName: 'Bưởi Da Xanh', quantity: 6, unitPrice: 69000, imageKey: 'buoiDaXanh' }),
      taoDongHang({ productId: '13', productName: 'Măng Cụt', quantity: 2, unitPrice: 120000, imageKey: 'mangCut' }),
    ],
    subtotal: 582000,
    shippingFee: 25000,
    discount: 0,
    total: 607000,
    status: 'completed',
    createdAt: '2026-04-20',
    paidAt: '2026-04-20',
    deliveredAt: '2026-04-22',
  },
  {
    id: '6',
    code: taoMaDon('2026-04-22', 6),
    userId: '1',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('1'),
      name: 'Nguyễn Thị Thay',
      email: 'thuy.ng@usedemail.com',
      phone: '0908 123 456',
      address: 'Lầu 12, Bitexco, Q.1, TP. Hồ Chí Minh',
      avatar: '👩',
    },
    items: [
      taoDongHang({ productId: '8', productName: 'Xoài Cát Hòa Lộc', quantity: 5, unitPrice: 80000, imageKey: 'xoaiCatHoaLoc' }),
      taoDongHang({ productId: '4', productName: 'Việt Quất Mỹ', quantity: 2, unitPrice: 75000, imageKey: 'vietQuatMy' }),
    ],
    subtotal: 550000,
    shippingFee: 25000,
    discount: 25000,
    total: 550000,
    status: 'completed',
    createdAt: '2026-04-22',
    paidAt: '2026-04-22',
    deliveredAt: '2026-04-23',
  },
  {
    id: '7',
    code: taoMaDon('2026-04-18', 7),
    userId: '1',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('1'),
      name: 'Nguyễn Thị Thay',
      email: 'thuy.ng@usedemail.com',
      phone: '0908 123 456',
      address: 'Lầu 12, Bitexco, Q.1, TP. Hồ Chí Minh',
      avatar: '👩',
    },
    items: [
      taoDongHang({ productId: '3', productName: 'Chuối Chín Vàng', quantity: 4, unitPrice: 45000, imageKey: 'chuoiChinVang' }),
      taoDongHang({ productId: '10', productName: 'Bưởi Da Xanh', quantity: 3, unitPrice: 69000, imageKey: 'buoiDaXanh' }),
    ],
    subtotal: 387000,
    shippingFee: 25000,
    discount: 0,
    total: 412000,
    status: 'shipping',
    createdAt: '2026-04-18',
    paidAt: '2026-04-18',
  },
  {
    id: '8',
    code: taoMaDon('2026-04-21', 8),
    userId: '3',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('3'),
      name: 'Lê Thị Lan Anh',
      email: 'lana.le@email.com',
      phone: '0909 876 543',
      address: '456 Tôn Đức Thắng, Q. 1, TP. Hồ Chí Minh',
      avatar: '👩',
    },
    items: [
      taoDongHang({ productId: '5', productName: 'Dâu Tây Đỏ', quantity: 10, unitPrice: 80000, imageKey: 'dauTayDo' }),
      taoDongHang({ productId: '6', productName: 'Nho Xanh Không Hạt', quantity: 8, unitPrice: 65000, imageKey: 'nhoXanhKhongHat' }),
      taoDongHang({ productId: '11', productName: 'Cherry Mỹ', quantity: 4, unitPrice: 149000, imageKey: 'cherryMy' }),
    ],
    subtotal: 2656000,
    shippingFee: 25000,
    discount: 41000,
    total: 2640000,
    status: 'completed',
    createdAt: '2026-04-21',
    paidAt: '2026-04-21',
    deliveredAt: '2026-04-22',
  },
  {
    id: '9',
    code: taoMaDon('2026-04-14', 9),
    userId: '3',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('3'),
      name: 'Lê Thị Lan Anh',
      email: 'lana.le@email.com',
      phone: '0909 876 543',
      address: '456 Tôn Đức Thắng, Q. 1, TP. Hồ Chí Minh',
      avatar: '👩',
    },
    items: [
      taoDongHang({ productId: '9', productName: 'Sầu Riêng Ri6', quantity: 5, unitPrice: 145000, imageKey: 'sauRiengRi6' }),
    ],
    subtotal: 725000,
    shippingFee: 20000,
    discount: 0,
    total: 745000,
    status: 'paid',
    createdAt: '2026-04-14',
    paidAt: '2026-04-14',
  },
  {
    id: '10',
    code: taoMaDon('2026-04-05', 10),
    userId: '3',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('3'),
      name: 'Lê Thị Lan Anh',
      email: 'lana.le@email.com',
      phone: '0909 876 543',
      address: '456 Tôn Đức Thắng, Q. 1, TP. Hồ Chí Minh',
      avatar: '👩',
    },
    items: [
      taoDongHang({ productId: '2', productName: 'Cam Navel', quantity: 6, unitPrice: 54000, imageKey: 'camNavel' }),
      taoDongHang({ productId: '15', productName: 'Vải Thiều', quantity: 4, unitPrice: 89000, imageKey: 'vaiThieu' }),
    ],
    subtotal: 790000,
    shippingFee: 20000,
    discount: 0,
    total: 810000,
    status: 'paid',
    createdAt: '2026-04-05',
    paidAt: '2026-04-05',
  },
  {
    id: '11',
    code: taoMaDon('2026-04-26', 11),
    userId: '5',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('5'),
      name: 'Đặng Thùy Trang',
      email: 'trang.dang@email.com',
      phone: '0903 222 889',
      address: '88 Võ Văn Tần, Q. 3, TP. Hồ Chí Minh',
      avatar: '👩',
    },
    items: [
      taoDongHang({ productId: '1', productName: 'Táo Mỹ Đỏ', quantity: 4, unitPrice: 45000, imageKey: 'taoMyDo' }),
      taoDongHang({ productId: '11', productName: 'Cherry Mỹ', quantity: 2, unitPrice: 149000, imageKey: 'cherryMy' }),
    ],
    subtotal: 476000,
    shippingFee: 25000,
    discount: 21000,
    total: 480000,
    status: 'completed',
    createdAt: '2026-04-26',
    paidAt: '2026-04-26',
    deliveredAt: '2026-04-27',
  },
  {
    id: '12',
    code: taoMaDon('2026-04-27', 12),
    userId: '6',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('6'),
      name: 'Nguyễn Văn A',
      email: 'a.nguyen@email.com',
      phone: '0914 567 890',
      address: '321 Lê Lợi, Q. 1, TP. Hồ Chí Minh',
      avatar: '👨',
    },
    items: [
      taoDongHang({ productId: '1', productName: 'Táo Mỹ Đỏ', quantity: 5, unitPrice: 45000, imageKey: 'taoMyDo' }),
      taoDongHang({ productId: '8', productName: 'Xoài Cát Hòa Lộc', quantity: 3, unitPrice: 80000, imageKey: 'xoaiCatHoaLoc' }),
    ],
    subtotal: 465000,
    shippingFee: 25000,
    discount: 0,
    total: 490000,
    status: 'pending',
    createdAt: '2026-04-27',
  },
  {
    id: '13',
    code: taoMaDon('2026-04-28', 13),
    userId: '6',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('6'),
      name: 'Nguyễn Văn A',
      email: 'a.nguyen@email.com',
      phone: '0914 567 890',
      address: '321 Lê Lợi, Q. 1, TP. Hồ Chí Minh',
      avatar: '👨',
    },
    items: [
      taoDongHang({ productId: '11', productName: 'Cherry Mỹ', quantity: 2, unitPrice: 149000, imageKey: 'cherryMy' }),
      taoDongHang({ productId: '6', productName: 'Nho Xanh Không Hạt', quantity: 4, unitPrice: 65000, imageKey: 'nhoXanhKhongHat' }),
    ],
    subtotal: 558000,
    shippingFee: 25000,
    discount: 0,
    total: 583000,
    status: 'paid',
    createdAt: '2026-04-28',
    paidAt: '2026-04-28',
  },
  {
    id: '14',
    code: taoMaDon('2026-04-25', 14),
    userId: '7',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('7'),
      name: 'Trần Thị B',
      email: 'b.tran@email.com',
      phone: '0916 789 012',
      address: '654 Trần Hưng Đạo, Q. 5, TP. Hồ Chí Minh',
      avatar: '👩',
    },
    items: [
      taoDongHang({ productId: '5', productName: 'Dâu Tây Đỏ', quantity: 8, unitPrice: 80000, imageKey: 'dauTayDo' }),
      taoDongHang({ productId: '13', productName: 'Măng Cụt', quantity: 3, unitPrice: 120000, imageKey: 'mangCut' }),
      taoDongHang({ productId: '4', productName: 'Việt Quất Mỹ', quantity: 2, unitPrice: 75000, imageKey: 'vietQuatMy' }),
    ],
    subtotal: 1090000,
    shippingFee: 25000,
    discount: 0,
    total: 1115000,
    status: 'shipping',
    createdAt: '2026-04-25',
    paidAt: '2026-04-25',
  },
  {
    id: '15',
    code: taoMaDon('2026-04-26', 15),
    userId: '7',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('7'),
      name: 'Trần Thị B',
      email: 'b.tran@email.com',
      phone: '0916 789 012',
      address: '654 Trần Hưng Đạo, Q. 5, TP. Hồ Chí Minh',
      avatar: '👩',
    },
    items: [
      taoDongHang({ productId: '9', productName: 'Sầu Riêng Ri6', quantity: 2, unitPrice: 145000, imageKey: 'sauRiengRi6' }),
      taoDongHang({ productId: '12', productName: 'Việt Quất', quantity: 5, unitPrice: 139000, imageKey: 'vietQuat' }),
    ],
    subtotal: 985000,
    shippingFee: 25000,
    discount: 50000,
    total: 960000,
    status: 'pending',
    createdAt: '2026-04-26',
  },
  {
    id: '16',
    code: taoMaDon('2026-04-29', 16),
    userId: '6',
    buyerSnapshot: {
      customerCode: taoMaKhachHang('6'),
      name: 'Nguyễn Văn A',
      email: 'a.nguyen@email.com',
      phone: '0914 567 890',
      address: '321 Lê Lợi, Q. 1, TP. Hồ Chí Minh',
      avatar: '👨',
    },
    items: [
      taoDongHang({ productId: '3', productName: 'Chuối Chín Vàng', quantity: 3, unitPrice: 45000, imageKey: 'chuoiChinVang' }),
      taoDongHang({ productId: '7', productName: 'Dứa Vàng', quantity: 6, unitPrice: 35000, imageKey: 'duaVang' }),
    ],
    subtotal: 345000,
    shippingFee: 25000,
    discount: 0,
    total: 370000,
    status: 'paid',
    createdAt: '2026-04-29',
    paidAt: '2026-04-29',
  },
];

export const ORDER_MOCK_LIST = orders;

export function getOrdersByUserId(userId: string): Order[] {
  return ORDER_MOCK_LIST.filter((order) => order.userId === userId).sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}

export function getOrderByCode(orderCode: string): Order | undefined {
  return ORDER_MOCK_LIST.find((order) => order.code === orderCode);
}

export function getOrderById(orderId: string): Order | undefined {
  return ORDER_MOCK_LIST.find((order) => order.id === orderId);
}

export function getOrderByRouteKey(routeKey: string): Order | undefined {
  return (
    getOrderById(routeKey) ??
    getOrderByCode(routeKey) ??
    getOrderByCode(`#${routeKey}`) ??
    getOrderByCode(`#ORD-${routeKey}`)
  );
}

export function getOrderByIndex(index: number): Order | undefined {
  if (!Number.isFinite(index) || index < 1) {
    return undefined;
  }

  return ORDER_MOCK_LIST[index - 1];
}

export function getOrderItemsWithProductInfo(order: Order) {
  return order.items.map((item) => {
    const product = SAN_PHAM_MOCK.find((productItem) => productItem.id === item.productId);

    return {
      ...item,
      imageUrl: layAnhSanPham((product?.imageKey ?? item.imageKey) as AnhSanPhamKey),
      productImageKey: product?.imageKey ?? item.imageKey,
    };
  });
}

export type CustomerOrderSummary = {
  customerId: string;
  customerCode: string;
  name: string;
  email: string;
  avatar: string;
  orderCount: number;
  totalSpent: number;
  latestOrderId: string;
  latestOrderCode: string;
  latestOrderDate: string;
  latestOrderStatus: Order['status'];
};

export function getCustomerOrderSummaries(): CustomerOrderSummary[] {
  const summaryMap = new Map<string, CustomerOrderSummary>();

  ORDER_MOCK_LIST.forEach((order) => {
    const currentSummary = summaryMap.get(order.userId);

    if (!currentSummary) {
      summaryMap.set(order.userId, {
        customerId: order.userId,
        customerCode: order.buyerSnapshot.customerCode,
        name: order.buyerSnapshot.name,
        email: order.buyerSnapshot.email,
        avatar: order.buyerSnapshot.avatar,
        orderCount: 1,
        totalSpent: order.total,
        latestOrderId: order.id,
        latestOrderCode: order.code,
        latestOrderDate: order.createdAt,
        latestOrderStatus: order.status,
      });
      return;
    }

    const isNewerOrder = order.createdAt > currentSummary.latestOrderDate;

    summaryMap.set(order.userId, {
      ...currentSummary,
      customerCode: order.buyerSnapshot.customerCode,
      orderCount: currentSummary.orderCount + 1,
      totalSpent: currentSummary.totalSpent + order.total,
      latestOrderId: isNewerOrder ? order.id : currentSummary.latestOrderId,
      latestOrderCode: isNewerOrder ? order.code : currentSummary.latestOrderCode,
      latestOrderDate: isNewerOrder ? order.createdAt : currentSummary.latestOrderDate,
      latestOrderStatus: isNewerOrder ? order.status : currentSummary.latestOrderStatus,
    });
  });

  return Array.from(summaryMap.values()).sort((left, right) => right.totalSpent - left.totalSpent);
}