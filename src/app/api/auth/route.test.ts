import { describe, expect, it, vi, beforeEach } from 'vitest';

const { queryMock, compareMock } = vi.hoisted(() => ({
  queryMock: vi.fn(),
  compareMock: vi.fn(),
}));

vi.mock('@/lib/db', () => ({
  default: { query: queryMock },
}));

vi.mock('bcryptjs', () => ({
  compare: compareMock,
}));

import { POST } from './route';

describe('POST /api/auth', () => {
  beforeEach(() => {
    queryMock.mockReset();
    compareMock.mockReset();
  });

  it('returns 401 for invalid credentials', async () => {
    queryMock.mockResolvedValueOnce([]);

    const response = await POST(
      new Request('http://localhost/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'missing@example.com',
          password: 'secret',
        }),
      })
    );

    expect(response.status).toBe(401);
  });

  it('returns a signed session for valid credentials', async () => {
    queryMock.mockResolvedValueOnce([
      {
        id: 'U001',
        email: 'admin@freshfruit.com',
        password: '$2b$10$hash',
        fullName: 'Admin FreshFruit',
        phone: '0123456789',
        address: '1 Admin St',
        city: 'Hanoi',
        district: 'Hoan Kiem',
        ward: '',
        role: 'admin',
      },
    ]);
    compareMock.mockResolvedValueOnce(true);

    const response = await POST(
      new Request('http://localhost/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'admin@freshfruit.com', password: '2' }),
      })
    );

    expect(response.status).toBe(200);
    const payload = await response.json();
    expect(payload.user.role).toBe('admin');
    expect(payload.token).toBeTruthy();
  });
});
