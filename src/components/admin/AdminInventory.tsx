'use client';

import { useState } from 'react';
import { AdminAddProduct } from './AdminAddProduct';

const inventoryMetrics = [
  {
    title: 'Tổng Sản Phẩm',
    value: '1,284',
    trend: 'Trong kho',
    statusClass: 'text-blue-600 bg-blue-50',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M4 6h16" />
        <path d="M6 10h12" />
        <path d="M8 14h8" />
        <path d="M10 18h4" />
      </svg>
    ),
  },
  {
    title: 'Sắp Hết Hàng',
    value: '12',
    trend: 'Cần nhập ngay',
    statusClass: 'text-rose-600 bg-rose-50',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="m12 3 9 16H3z" />
        <path d="M12 9v4" />
        <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: 'Hết Hàng',
    value: '4',
    trend: 'Cần tái lập kế',
    statusClass: 'text-gray-600 bg-gray-50',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M6 12h12" />
      </svg>
    ),
  },
  {
    title: 'Danh Mục',
    value: '8',
    trend: 'Loại sản phẩm',
    statusClass: 'text-violet-600 bg-violet-50',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M3 3h18v18H3z" />
        <path d="M3 9h18" />
        <path d="M9 3v18" />
      </svg>
    ),
  },
] as const;

const inventoryItems = [
  {
    image: '🌽',
    id: '#FP-8891',
    name: 'Tào Gala Hữu Cơ',
    category: 'Hoa cây',
    stock: 65,
    unit: 'cái',
    price: '65.000đ',
    status: 'Còn hàng',
  },
  {
    image: '🥒',
    id: '#VS-8421',
    name: 'Cà chua Heirloom',
    category: 'Rau cộ',
    stock: 12,
    unit: 'cái',
    price: '120.000đ',
    status: 'Sắp hết',
  },
  {
    image: '🥕',
    id: '#VP-1039',
    name: 'Cà rốt bố',
    category: 'Rau cộ',
    stock: 8,
    unit: 'cái',
    price: '35.000đ',
    status: 'Còn hàng',
  },
  {
    image: '🍆',
    id: '#FP-0031',
    name: 'Chanh vàng Meyer',
    category: 'Quả hạt',
    stock: 2,
    unit: 'cái',
    price: '85.000đ',
    status: 'Hết hàng',
  },
] as const;

function getInventoryStatusColor(status: string): string {
  if (status === 'Còn hàng') return 'bg-emerald-100 text-emerald-700';
  if (status === 'Sắp hết') return 'bg-amber-100 text-amber-700';
  return 'bg-rose-100 text-rose-700';
}

export function AdminInventory() {
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddProduct = async (formData: any) => {
    const response = await fetch('/api/admin/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        productId: formData.productId,
        productName: formData.productName,
        description: formData.description,
        price: formData.price,
        stock: formData.stock,
        origin: formData.origin,
        weight: formData.weight,
        imageUrl: formData.imageUrl,
        status: formData.status,
        discountPercent: formData.discountPercent,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Thêm sản phẩm thất bại');
    }

    // Hiển thị thông báo thành công
    alert('✅ Thêm sản phẩm thành công!');
    setShowAddForm(false);
    // Refresh danh sách sản phẩm
    window.location.reload();
  };

  const handleDeleteProduct = async (productId: string, productName: string) => {
    if (!confirm(`Bạn có chắc muốn xóa sản phẩm "${productName}" không?`)) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/products/${productId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (!response.ok) {
        alert('❌ Lỗi: ' + data.error);
        return;
      }

      alert('✅ Xóa sản phẩm thành công!');
      window.location.reload();
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Không thể xóa sản phẩm';
      alert('❌ Lỗi: ' + errorMsg);
      console.error('Error deleting product:', error);
    }
  };

  return (
    <>
      {showAddForm && (
        <AdminAddProduct onClose={() => setShowAddForm(false)} onSubmit={handleAddProduct} />
      )}
      <section className="mb-3 rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#123f36]">Quản lý Kho hàng</h1>
            <p className="text-sm text-[#63837b]">Quản lý mục tồn kho và cập nhật giá các danh mục.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddForm(true)}
            className="rounded-xl bg-[#2a8f76] px-4 py-2 text-sm font-semibold text-white hover:bg-[#227861]"
          >
            + Thêm sản phẩm
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {inventoryMetrics.map((card) => (
          <article key={card.title} className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
            <div className="mb-3 flex items-center justify-between">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ecf6f4] text-[#2d6b60]">{card.icon}</span>
              <span className={`rounded-full px-2 py-1 text-xs font-semibold ${card.statusClass}`}>{card.trend}</span>
            </div>
            <p className="text-sm text-[#5e7e76]">{card.title}</p>
            <p className="mt-1 text-xl font-bold text-[#123f36]">{card.value}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#1f6053]">Đơn vị tồn kho</h2>
          <div className="flex gap-2">
            <input type="text" placeholder="Tìm kiếm nhà hàng ..." className="rounded-lg border border-[#d7ebe6] px-3 py-1.5 text-sm" />
            <button type="button" className="rounded-lg border border-[#d7ebe6] px-3 py-1.5 text-sm text-[#3a665d]">
              ≡
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-[#365f56]">
            <thead>
              <tr className="border-b border-[#e2f1ed] text-xs uppercase tracking-wide text-[#7f9d95]">
                <th className="px-2 py-3">Hình Ảnh</th>
                <th className="px-2 py-3">Mã Sản Phẩm</th>
                <th className="px-2 py-3">Tên Sản Phẩm</th>
                <th className="px-2 py-3">Danh Mục</th>
                <th className="px-2 py-3">Số Lượng Tồn</th>
                <th className="px-2 py-3">Giá Bán</th>
                <th className="px-2 py-3">Trạng Thái</th>
                <th className="px-2 py-3 text-center">Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {inventoryItems.map((item) => (
                <tr key={item.id} className="border-b border-[#edf6f3]">
                  <td className="px-2 py-3 text-center text-xl">{item.image}</td>
                  <td className="px-2 py-3 font-semibold text-[#1f6658]">{item.id}</td>
                  <td className="px-2 py-3">{item.name}</td>
                  <td className="px-2 py-3">{item.category}</td>
                  <td className="px-2 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-gray-200">
                        <div className="h-full bg-emerald-500" style={{ width: `${Math.min(item.stock / 100 * 100, 100)}%` }} />
                      </div>
                      <span className="text-xs font-semibold">{item.stock}%</span>
                    </div>
                  </td>
                  <td className="px-2 py-3 font-semibold">{item.price}</td>
                  <td className="px-2 py-3">
                    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${getInventoryStatusColor(item.status)}`}>{item.status}</span>
                  </td>
                  <td className="px-2 py-3 text-center">
                    <button type="button" className="text-[#2a8f76] hover:text-[#227861]">
                      ✏️
                    </button>
                    <button 
                      type="button" 
                      onClick={() => handleDeleteProduct(item.id, item.name)}
                      className="ml-2 text-rose-600 hover:text-rose-700"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#e2f1ed] pt-4 text-sm text-[#7f9d95]">
          <span>Hiển thị 1 - 5 / 1.284 sản phẩm</span>
          <div className="flex gap-1">
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              ←
            </button>
            <button type="button" className="rounded bg-[#1f775f] px-2 py-1 text-white">
              1
            </button>
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              2
            </button>
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              3
            </button>
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              287
            </button>
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
