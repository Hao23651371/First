import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach } from 'vitest';

const mockRouter = { replace: vi.fn(), refresh: vi.fn() };

vi.mock('next/navigation', () => ({
  useRouter: () => mockRouter,
  useSearchParams: () => ({ get: (_: string) => null }),
}));

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) => <a href={href}>{children}</a>,
}));

vi.mock('@/components/auth/AuthSplitLayout', () => ({
  AuthSplitLayout: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="auth-layout">{children}</div>
  ),
}));

import LoginForm from '@/app/(auth)/login/LoginForm';

describe('Login Flow', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders email and password input fields', () => {
    render(<LoginForm />);
    expect(screen.getByPlaceholderText('Nhập email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Nhập mật khẩu')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Đăng Nhập Ngay/i })
    ).toBeInTheDocument();
  });

  it('shows validation error when submitting empty email', async () => {
    render(<LoginForm />);
    fireEvent.click(screen.getByRole('button', { name: /Đăng Nhập Ngay/i }));
    await waitFor(() => {
      const errors = document.querySelectorAll('.text-red-600, .text-rose-600');
      expect(errors.length).toBeGreaterThan(0);
    });
  });

  it('shows validation error for invalid email format', async () => {
    render(<LoginForm />);
    fireEvent.change(screen.getByPlaceholderText('Nhập email'), {
      target: { value: 'khong-phai-email' },
    });
    fireEvent.change(screen.getByPlaceholderText('Nhập mật khẩu'), {
      target: { value: 'password123' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Đăng Nhập Ngay/i }));
    await waitFor(() => {
      const errors = document.querySelectorAll('.text-red-600, .text-rose-600');
      expect(errors.length).toBeGreaterThan(0);
    });
  });

  it('displays server error message on failed login', async () => {
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      json: async () => ({ message: 'Sai email hoặc mật khẩu.' }),
    } as Response);

    render(<LoginForm />);
    fireEvent.change(screen.getByPlaceholderText('Nhập email'), {
      target: { value: 'wrong@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('Nhập mật khẩu'), {
      target: { value: 'wrongpassword' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Đăng Nhập Ngay/i }));

    await waitFor(() => {
      expect(screen.getByText('Sai email hoặc mật khẩu.')).toBeInTheDocument();
    });
  });

  it('redirects admin user to /admin on successful login', async () => {
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        token: 'mock-token-abc',
        user: { id: 'U001', name: 'Admin', role: 'admin' },
      }),
    } as Response);

    render(<LoginForm />);
    fireEvent.change(screen.getByPlaceholderText('Nhập email'), {
      target: { value: 'admin@freshfruit.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('Nhập mật khẩu'), {
      target: { value: 'admin123' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Đăng Nhập Ngay/i }));

    await waitFor(() => {
      expect(mockRouter.replace).toHaveBeenCalledWith('/admin');
    });
  });

  it('redirects regular user to / on successful login', async () => {
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        token: 'mock-token-xyz',
        user: { id: 'U002', name: 'User', role: 'user' },
      }),
    } as Response);

    render(<LoginForm />);
    fireEvent.change(screen.getByPlaceholderText('Nhập email'), {
      target: { value: 'user@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('Nhập mật khẩu'), {
      target: { value: 'password123' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Đăng Nhập Ngay/i }));

    await waitFor(() => {
      expect(mockRouter.replace).toHaveBeenCalledWith('/');
    });
  });
});
