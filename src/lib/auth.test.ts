import { describe, expect, it } from 'vitest';
import {
  buildAuthCookieOptions,
  createAuthToken,
  getAuthenticatedUserFromRequest,
  verifyAuthToken,
} from '@/lib/auth';

describe('auth helpers', () => {
  it('creates and verifies a signed auth token', async () => {
    const token = await createAuthToken({
      id: 'U999',
      name: 'Test User',
      role: 'user',
      email: 'test@example.com',
    });

    const user = await verifyAuthToken(token);
    expect(user?.id).toBe('U999');
    expect(user?.name).toBe('Test User');
    expect(user?.role).toBe('user');
  });

  it('reads the auth user from a Request cookie header', async () => {
    const token = await createAuthToken({
      id: 'U998',
      name: 'Request User',
      role: 'admin',
      email: 'admin@example.com',
    });

    const request = new Request('http://localhost/api/auth/me', {
      headers: {
        cookie: `auth_token=${token}`,
      },
    });

    const user = await getAuthenticatedUserFromRequest(request);
    expect(user?.role).toBe('admin');
  });

  it('returns secure cookie options', () => {
    const options = buildAuthCookieOptions();
    expect(options.path).toBe('/');
    expect(options.sameSite).toBe('lax');
    expect(options.httpOnly).toBe(true);
  });
});
