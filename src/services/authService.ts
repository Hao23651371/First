const BASE = '/api';

export interface AuthUser {
  id: string;
  name: string;
  role: 'user' | 'admin';
  email?: string;
  phone?: string;
  address?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export const authService = {
  async login(payload: LoginPayload) {
    const res = await fetch(`${BASE}/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Đăng nhập thất bại');
    return json as { token: string; user: AuthUser };
  },

  async register(payload: RegisterPayload) {
    const res = await fetch(`${BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Đăng ký thất bại');
    return json as { message: string };
  },

  async getMe() {
    const res = await fetch(`${BASE}/auth/me`, {
      cache: 'no-store',
      credentials: 'include',
    });
    if (!res.ok) return null;
    const json = await res.json();
    return (json.user as AuthUser) ?? null;
  },

  async logout() {
    const res = await fetch(`${BASE}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    if (!res.ok) throw new Error('Đăng xuất thất bại');
  },

  async updateProfile(payload: Partial<{ fullName: string; phone: string; address: string; city: string; district: string; ward: string }>) {
    const res = await fetch(`${BASE}/auth/me`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Cập nhật thất bại');
    return json as { message: string; user: AuthUser };
  },
};
