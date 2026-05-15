import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { AdminAddProduct } from '@/components/admin/AdminAddProduct';

describe('Add Product Flow', () => {
  const mockOnClose = vi.fn();
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  async function renderProduct(id: string) {
    let result: ReturnType<typeof render>;
    await act(async () => {
      result = render(
        <AdminAddProduct
          nextProductId={id}
          onClose={mockOnClose}
          onSubmit={mockOnSubmit}
        />
      );
    });
    return result!;
  }

  it('renders all required form fields', async () => {
    await renderProduct('P031');
    expect(screen.getByPlaceholderText('vd: Táo đỏ')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('vd: 45000')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('vd: 100')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Thêm Sản Phẩm/i })).toBeInTheDocument();
  });

  it('pre-fills the product ID with the provided value', async () => {
    await renderProduct('P031');
    const productIdInput = screen.getByPlaceholderText('Tự động tạo') as HTMLInputElement;
    expect(productIdInput.value).toBe('P031');
  });

  it('shows validation errors when submitting without required fields', async () => {
    await renderProduct('P032');
    fireEvent.click(screen.getByRole('button', { name: /Thêm Sản Phẩm/i }));
    await waitFor(() => {
      expect(mockOnSubmit).not.toHaveBeenCalled();
    });
  });

  it('switches to file upload mode when clicking "Upload từ máy tính"', async () => {
    await renderProduct('P033');
    expect(screen.getByPlaceholderText('https://example.com/image.jpg')).toBeInTheDocument();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Upload từ máy tính/i }));
    });
    expect(screen.queryByPlaceholderText('https://example.com/image.jpg')).not.toBeInTheDocument();
    expect(screen.getByText(/Upload trực tiếp lên Cloudinary/i)).toBeInTheDocument();
  });

  it('switches back to URL mode from file upload mode', async () => {
    await renderProduct('P034');
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Upload từ máy tính/i }));
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Dán URL ảnh/i }));
    });
    expect(screen.getByPlaceholderText('https://example.com/image.jpg')).toBeInTheDocument();
  });

  it('calls onClose when cancel button is clicked', async () => {
    await renderProduct('P035');
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Hủy' }));
    });
    expect(mockOnClose).toHaveBeenCalledOnce();
  });

  it('shows image preview when a valid URL is entered', async () => {
    await renderProduct('P036');
    await act(async () => {
      fireEvent.change(screen.getByPlaceholderText('https://example.com/image.jpg'), {
        target: { value: 'https://example.com/apple.jpg' },
      });
    });
    await waitFor(() => {
      const preview = screen.getByAltText('Preview') as HTMLImageElement;
      expect(preview).toBeInTheDocument();
      expect(preview.src).toContain('apple.jpg');
    });
  });
});
