/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import { AdminAddProduct } from './AdminAddProduct';
import type { AdminProductFormValues } from '@/lib/schemas';

const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dxk6xlsre';
const CLOUDINARY_UPLOAD_PRESET =
  process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'tcchvknh';

const inventoryMetrics = [
  {
    title: 'Tổng Sản Phẩm',
    value: '0',
    trend: 'Trong kho',
    statusClass: 'text-blue-600 bg-blue-50',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M4 6h16" />
        <path d="M6 10h12" />
        <path d="M8 14h8" />
        <path d="M10 18h4" />
      </svg>
    ),
  },
  {
    title: 'Sắp Hết Hàng',
    value: '0',
    trend: 'Cần nhập ngay',
    statusClass: 'text-rose-600 bg-rose-50',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="m12 3 9 16H3z" />
        <path d="M12 9v4" />
        <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: 'Hết Hàng',
    value: '0',
    trend: 'Cần tái lập kế',
    statusClass: 'text-gray-600 bg-gray-50',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M6 12h12" />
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

interface Product {
  productId: string;
  productName: string;
  price: number;
  stock: number;
  status: string;
  origin?: string;
  weight?: string;
  imageUrl?: string;
  description?: string;
  discountPercent?: number;
}

interface EditingProduct extends Product {
  isEditing?: boolean;
}

export function AdminInventory() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [products, setProducts] = useState<EditingProduct[]>([]);
  const [displayedProducts, setDisplayedProducts] = useState<EditingProduct[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<EditingProduct | null>(null);
  const [metrics, setMetrics] = useState({
    total: 0,
    lowStock: 0,
    outOfStock: 0,
  });
  const [toast, setToast] = useState<{
    show: boolean;
    type: 'success' | 'error' | 'info';
    message: string;
  }>({
    show: false,
    type: 'info',
    message: '',
  });
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    productId?: string;
    productName?: string;
  }>({ open: false });
  const [editUploadMode, setEditUploadMode] = useState<'url' | 'file'>('url');
  const [editIsUploading, setEditIsUploading] = useState(false);
  const [editUploadError, setEditUploadError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const calculateMetrics = (productList: Product[]) => {
    const total = productList.length;
    const lowStock = productList.filter(
      (p) => p.stock > 0 && p.stock <= 20
    ).length;
    const outOfStock = productList.filter((p) => p.stock === 0).length;
    setMetrics({ total, lowStock, outOfStock });
  };

  const getNextProductId = (productList: Product[]) => {
    let max = 0;
    for (const product of productList) {
      const match = String(product.productId || '').match(/^P(\d+)$/);
      if (match) {
        max = Math.max(max, Number(match[1]));
      }
    }
    return `P${String(max + 1).padStart(3, '0')}`;
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/products?list=true');
      const data = await response.json();

      if (response.ok && data.data) {
        const productList = data.data;
        setProducts(productList);
        setDisplayedProducts(productList);
        calculateMetrics(productList);
      }
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = () => {
    const q = searchInput.trim();
    if (!q) {
      setDisplayedProducts(products);
      return;
    }

    const qLower = q.toLowerCase();
    const matches = products.filter((p) => {
      if (p.productId === q) return true; // exact match on code
      if (p.productName && p.productName.toLowerCase() === qLower) return true; // case-insensitive exact match on name
      return false;
    });

    setDisplayedProducts(matches);
  };

  const handleAddProduct = async (formData: AdminProductFormValues) => {
    const response = await fetch('/api/admin/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        productId: formData.productId,
        productName: formData.productName,
        description: formData.description,
        price: Number(formData.price),
        stock: Number(formData.stock),
        origin: formData.origin,
        weight: formData.weight,
        imageUrl: formData.imageUrl,
        status: formData.status,
        discountPercent: Number(formData.discountPercent || 0),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      showToast(data.error || 'Thêm sản phẩm thất bại', 'error');
      throw new Error(data.error || 'Thêm sản phẩm thất bại');
    }

    showToast('Thêm sản phẩm thành công!', 'success');
    setShowAddForm(false);
    await fetchProducts();
  };

  const handleEditStart = (product: Product) => {
    setEditingId(product.productId);
    setEditFormData(product);
    setEditUploadMode('url');
    setEditUploadError('');
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditFormData(null);
    setEditUploadMode('url');
    setEditUploadError('');
  };

  const handleEditChange = (field: keyof Product, value: any) => {
    if (editFormData) {
      const newData = {
        ...editFormData,
        [field]: value,
      };
      // Reset discount to 0 if status changes away from "Sale"
      if (field === 'status' && value !== 'Sale') {
        newData.discountPercent = 0;
      }
      setEditFormData(newData);
    }
  };

  const handleEditUploadImage = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setEditUploadError('Chỉ hỗ trợ file ảnh.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setEditUploadError('File ảnh phải nhỏ hơn 5MB.');
      return;
    }
    setEditUploadError('');
    setEditIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: 'POST', body: formData }
      );
      const data = await response.json();
      if (!response.ok || !data.secure_url) {
        throw new Error(data?.error?.message || 'Upload ảnh thất bại');
      }
      handleEditChange('imageUrl', data.secure_url);
    } catch (error) {
      setEditUploadError(
        error instanceof Error ? error.message : 'Không thể upload ảnh'
      );
    } finally {
      setEditIsUploading(false);
    }
  };

  const handleEditSave = async () => {
    if (!editFormData || !editingId) return;

    try {
      const response = await fetch(`/api/admin/products/${editingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productName: editFormData.productName,
          description: editFormData.description,
          price: editFormData.price,
          stock: editFormData.stock,
          origin: editFormData.origin,
          weight: editFormData.weight,
          imageUrl: editFormData.imageUrl,
          status: editFormData.status,
          discountPercent: editFormData.discountPercent,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        showToast(data.error || 'Cập nhật thất bại', 'error');
        return;
      }

      showToast('Cập nhật sản phẩm thành công!', 'success');
      setEditingId(null);
      setEditFormData(null);
      fetchProducts();
    } catch (error) {
      const errorMsg =
        error instanceof Error ? error.message : 'Không thể cập nhật sản phẩm';
      showToast(errorMsg, 'error');
      console.error('Error updating product:', error);
    }
  };

  const handleDeleteProduct = (productId: string, productName: string) => {
    setConfirmDialog({ open: true, productId, productName });
  };

  const performDeleteProduct = async () => {
    const { productId, productName } = confirmDialog;
    if (!productId) return setConfirmDialog({ open: false });

    try {
      const response = await fetch(`/api/admin/products/${productId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (!response.ok) {
        showToast(data.error || 'Xóa sản phẩm thất bại', 'error');
        setConfirmDialog({ open: false });
        return;
      }

      showToast('Xóa sản phẩm thành công!', 'success');
      setConfirmDialog({ open: false });
      fetchProducts();
    } catch (error) {
      const errorMsg =
        error instanceof Error ? error.message : 'Không thể xóa sản phẩm';
      showToast(errorMsg, 'error');
      setConfirmDialog({ open: false });
      console.error('Error deleting product:', error);
    }
  };

  const getProductStatus = (stock: number) => {
    if (stock === 0) return 'Hết hàng';
    if (stock <= 20) return 'Sắp hết';
    return 'Còn hàng';
  };

  function showToast(
    message: string,
    type: 'success' | 'error' | 'info' = 'info'
  ) {
    setToast({ show: true, type, message });
    window.setTimeout(() => setToast((t) => ({ ...t, show: false })), 3500);
  }

  return (
    <>
      {showAddForm && (
        <AdminAddProduct
          nextProductId={getNextProductId(products)}
          onClose={() => setShowAddForm(false)}
          onSubmit={handleAddProduct}
        />
      )}
      <section className="mb-3 rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#123f36]">
              Quản lý Kho hàng
            </h1>
            <p className="text-sm text-[#63837b]">
              Quản lý mục tồn kho và cập nhật giá các danh mục.
            </p>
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

      {/* Low Stock Alert Banner */}
      {metrics.lowStock > 0 || metrics.outOfStock > 0 ? (
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-2xl">⚠️</span>
            <div className="flex-1">
              <p className="font-semibold text-amber-800">Cảnh báo tồn kho</p>
              <p className="text-sm text-amber-700">
                {metrics.outOfStock > 0 && (
                  <span className="font-bold text-red-700">
                    {metrics.outOfStock} sản phẩm hết hàng
                  </span>
                )}
                {metrics.outOfStock > 0 && metrics.lowStock > 0 && ' · '}
                {metrics.lowStock > 0 && (
                  <span>{metrics.lowStock} sản phẩm sắp hết (≤10 cái)</span>
                )}
                . Hãy nhập thêm hàng!
              </p>
            </div>
          </div>
        </section>
      ) : null}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {inventoryMetrics.map((card, idx) => {
          let displayValue = '0';
          if (idx === 0) displayValue = metrics.total.toString();
          else if (idx === 1) displayValue = metrics.lowStock.toString();
          else if (idx === 2) displayValue = metrics.outOfStock.toString();

          return (
            <article
              key={card.title}
              className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ecf6f4] text-[#2d6b60]">
                  {card.icon}
                </span>
                <span
                  className={`rounded-full px-2 py-1 text-xs font-semibold ${card.statusClass}`}
                >
                  {card.trend}
                </span>
              </div>
              <p className="text-sm text-[#5e7e76]">{card.title}</p>
              <p className="mt-1 text-xl font-bold text-[#123f36]">
                {displayValue}
              </p>
            </article>
          );
        })}
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#1f6053]">
            Đơn vị tồn kho
          </h2>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Tìm kiếm theo mã hoặc tên sản phẩm"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                if (e.target.value.trim() === '')
                  setDisplayedProducts(products);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSearchSubmit();
                }
              }}
              className="rounded-lg border border-[#d7ebe6] px-3 py-1.5 text-sm"
            />
            <button
              type="button"
              onClick={handleSearchSubmit}
              className="rounded-lg border border-[#d7ebe6] px-3 py-1.5 text-sm text-[#3a665d]"
            >
              Tìm
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-[#365f56]">
            <thead>
              <tr className="border-b border-[#e2f1ed] text-xs uppercase tracking-wide text-[#7f9d95]">
                <th className="px-2 py-3">Mã Sản Phẩm</th>
                <th className="px-2 py-3">Tên Sản Phẩm</th>
                <th className="px-2 py-3">Số Lượng Tồn</th>
                <th className="px-2 py-3">Giá Bán</th>
                <th className="px-2 py-3">Trạng Thái</th>
                <th className="px-2 py-3 text-center">Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-8 text-center text-sm text-gray-500"
                  >
                    Đang tải...
                  </td>
                </tr>
              ) : displayedProducts.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-8 text-center text-sm text-gray-500"
                  >
                    Không có sản phẩm
                  </td>
                </tr>
              ) : (
                displayedProducts.map((product) => {
                  const isLow = product.stock > 0 && product.stock <= 10;
                  const isOut = product.stock === 0;
                  return (
                    <tr
                      key={product.productId}
                      className={`border-b border-[#edf6f3] transition ${isOut ? 'bg-red-50' : isLow ? 'bg-amber-50' : ''}`}
                    >
                      <td className="px-2 py-3 font-semibold text-[#1f6658]">
                        {product.productId}
                      </td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-1">
                          {product.productName}
                          {isLow && !isOut && (
                            <span
                              className="ml-1 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-700"
                              title="Sắp hết hàng"
                            >
                              ⚠ Sắp hết
                            </span>
                          )}
                          {isOut && (
                            <span
                              className="ml-1 rounded-full bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-700"
                              title="Hết hàng"
                            >
                              ✕ Hết
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-gray-200">
                            <div
                              className={`h-full ${isOut ? 'bg-red-500' : isLow ? 'bg-amber-500' : 'bg-emerald-500'}`}
                              style={{
                                width: `${Math.min((product.stock / 100) * 100, 100)}%`,
                              }}
                            />
                          </div>
                          <span
                            className={`text-xs font-semibold ${isOut ? 'text-red-600' : isLow ? 'text-amber-600' : ''}`}
                          >
                            {product.stock}
                          </span>
                        </div>
                      </td>
                      <td className="px-2 py-3 font-semibold">
                        {(product.price || 0).toLocaleString('vi-VN')}đ
                      </td>
                      <td className="px-2 py-3">
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-semibold ${getInventoryStatusColor(getProductStatus(product.stock))}`}
                        >
                          {getProductStatus(product.stock)}
                        </span>
                      </td>
                      <td className="px-2 py-3 text-center">
                        <button
                          type="button"
                          onClick={() => handleEditStart(product)}
                          className="text-[#2a8f76] hover:text-[#227861]"
                          title="Sửa sản phẩm"
                        >
                          ✏️
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleDeleteProduct(
                              product.productId,
                              product.productName
                            )
                          }
                          className="ml-2 text-rose-600 hover:text-rose-700"
                          title="Xóa sản phẩm"
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer count removed as requested */}
      </section>

      {/* Edit Modal */}
      {editingId && editFormData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4"
          onClick={() => handleEditCancel()}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-black/5"
          >
            <h2 className="mb-4 text-xl font-bold text-[#123f36]">
              Sửa Sản Phẩm
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Tên sản phẩm
                </label>
                <input
                  type="text"
                  value={editFormData.productName}
                  onChange={(e) =>
                    handleEditChange('productName', e.target.value)
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-[#2a8f76]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Mô tả
                </label>
                <textarea
                  value={editFormData.description || ''}
                  onChange={(e) =>
                    handleEditChange('description', e.target.value)
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-[#2a8f76]"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Giá bán (VNĐ)
                  </label>
                  <input
                    type="number"
                    value={editFormData.price}
                    onChange={(e) =>
                      handleEditChange('price', parseInt(e.target.value))
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-[#2a8f76]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Số lượng tồn
                  </label>
                  <input
                    type="number"
                    value={editFormData.stock}
                    onChange={(e) =>
                      handleEditChange('stock', parseInt(e.target.value))
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-[#2a8f76]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Xuất xứ
                  </label>
                  <input
                    type="text"
                    value={editFormData.origin || ''}
                    onChange={(e) => handleEditChange('origin', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-[#2a8f76]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Trọng lượng
                  </label>
                  <input
                    type="text"
                    value={editFormData.weight || ''}
                    onChange={(e) => handleEditChange('weight', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-[#2a8f76]"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 p-3">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Hình ảnh sản phẩm
                </label>
                <div className="mb-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditUploadMode('url');
                      setEditUploadError('');
                    }}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold ${editUploadMode === 'url' ? 'bg-[#2a8f76] text-white' : 'bg-[#edf6f3] text-[#2a8f76]'}`}
                  >
                    Dán URL ảnh
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditUploadMode('file');
                      setEditUploadError('');
                    }}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold ${editUploadMode === 'file' ? 'bg-[#2a8f76] text-white' : 'bg-[#edf6f3] text-[#2a8f76]'}`}
                  >
                    Upload từ máy tính
                  </button>
                </div>

                {editUploadMode === 'url' ? (
                  <input
                    type="text"
                    value={editFormData.imageUrl || ''}
                    onChange={(e) =>
                      handleEditChange('imageUrl', e.target.value)
                    }
                    placeholder="https://example.com/image.jpg"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#2a8f76]"
                  />
                ) : (
                  <div className="space-y-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleEditUploadImage(file);
                      }}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
                    />
                    {editIsUploading && (
                      <p className="text-xs font-semibold text-[#2a8f76]">
                        Đang upload ảnh lên Cloudinary...
                      </p>
                    )}
                    {editUploadError && (
                      <p className="text-xs font-semibold text-rose-600">
                        {editUploadError}
                      </p>
                    )}
                  </div>
                )}

                {editFormData.imageUrl ? (
                  <div className="mt-2 overflow-hidden rounded-lg border border-gray-200">
                    <p className="px-2 pt-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Xem trước
                    </p>
                    <img
                      src={editFormData.imageUrl}
                      alt="Preview ảnh sản phẩm"
                      className="h-32 w-full object-cover p-2"
                    />
                  </div>
                ) : null}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Trạng thái
                  </label>
                  <select
                    value={editFormData.status}
                    onChange={(e) => handleEditChange('status', e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-[#2a8f76]"
                  >
                    <option value="normal">Normal</option>
                    <option value="Hot">Hot</option>
                    <option value="Sale">Sale</option>
                    <option value="New">New</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Giảm giá (%)
                  </label>
                  <input
                    type="number"
                    value={editFormData.discountPercent || 0}
                    onChange={(e) =>
                      handleEditChange(
                        'discountPercent',
                        parseInt(e.target.value)
                      )
                    }
                    disabled={editFormData.status !== 'Sale'}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 outline-none ${
                      editFormData.status === 'Sale'
                        ? 'border-gray-300 focus:border-[#2a8f76]'
                        : 'border-gray-200 bg-gray-100 text-gray-500 cursor-not-allowed'
                    }`}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={handleEditCancel}
                className="flex-1 rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-700 hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleEditSave}
                className="flex-1 rounded-lg bg-[#2a8f76] px-4 py-2 font-medium text-white hover:bg-[#227861]"
              >
                Lưu Thay Đổi
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Toast */}
      {toast.show && (
        <div className="fixed left-1/2 top-6 z-50 -translate-x-1/2">
          <div
            className={`max-w-lg rounded-lg px-4 py-3 shadow-lg ring-1 ring-black/5 ${toast.type === 'success' ? 'bg-emerald-50 text-emerald-800' : toast.type === 'error' ? 'bg-rose-50 text-rose-800' : 'bg-sky-50 text-sky-800'}`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 text-xl">
                {toast.type === 'success'
                  ? '✅'
                  : toast.type === 'error'
                    ? '⚠️'
                    : 'ℹ️'}
              </div>
              <div className="flex-1">
                <div className="font-semibold">
                  {toast.type === 'success'
                    ? 'Thành công'
                    : toast.type === 'error'
                      ? 'Lỗi'
                      : 'Thông tin'}
                </div>
                <div className="mt-1 text-sm">{toast.message}</div>
              </div>
              <button
                onClick={() => setToast((t) => ({ ...t, show: false }))}
                className="ml-3 text-sm font-semibold text-neutral-600"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {confirmDialog.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4"
          onClick={() => setConfirmDialog({ open: false })}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-black/5"
          >
            <h3 className="text-lg font-semibold text-[#123f36]">
              Xác nhận xóa
            </h3>
            <p className="mt-3 text-sm text-[#37584f]">{`Bạn có chắc muốn xóa sản phẩm "${confirmDialog.productName}" không?`}</p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setConfirmDialog({ open: false })}
                className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                onClick={performDeleteProduct}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-rose-700"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
