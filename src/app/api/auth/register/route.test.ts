import { beforeEach, describe, expect, it, vi } from 'vitest';

const { queryMock, hashMock } = vi.hoisted(() => ({
  queryMock: vi.fn(),
  hashMock: vi.fn(),
}));

vi.mock('@/lib/db', () => ({
  default: { query: queryMock },
}));

vi.mock('bcryptjs', () => ({
  hash: hashMock,
}));

import { POST } from './route';

describe('POST /api/auth/register', () => {
  beforeEach(() => {
    queryMock.mockReset();
    hashMock.mockReset();
  });

  it('returns 409 when email already exists', async () => {
    queryMock.mockResolvedValueOnce([{ id: 'U001' }]);

    const response = await POST(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'Nguyen Van A',
          phone: '0987654321',
          email: 'user@example.com',
          password: '123456',
          confirmPassword: '123456',
        }),
      })
    );

    expect(response.status).toBe(409);
  });

  it('creates a new customer account', async () => {
    queryMock
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce({})
      .mockResolvedValueOnce([
        {
          id: 'U010',
          email: 'newuser@example.com',
          fullName: 'New User',
          phone: '0987654321',
          address: null,
          city: null,
          district: null,
          ward: null,
          role: 'user',
        },
      ]);
    hashMock.mockResolvedValueOnce('hashed-password');

    const response = await POST(
      new Request('http://localhost/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'New User',
          phone: '0987654321',
          email: 'newuser@example.com',
          password: '123456',
          confirmPassword: '123456',
        }),
      })
    );

    expect(response.status).toBe(201);
    const payload = await response.json();
    expect(payload.user.role).toBe('user');
    expect(payload.token).toBeTruthy();
  });
});
