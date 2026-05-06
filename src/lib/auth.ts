import { NextRequest, NextResponse } from 'next/server';

export const AUTH_COOKIE_NAME = 'auth_token';
export const AUTH_ROLE_COOKIE_NAME = 'user_role';

export type AuthRole = 'admin' | 'user';

export type AuthenticatedUser = {
  id: string;
  name: string;
  role: AuthRole;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  district?: string;
  ward?: string;
};

type AuthTokenPayload = AuthenticatedUser & {
  sub: string;
  iat: number;
  exp: number;
};

const TOKEN_TTL_SECONDS = 24 * 60 * 60;
const DEFAULT_SECRET = 'dev-auth-secret-change-me';
const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function getAuthSecret() {
  return (
    process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET ?? DEFAULT_SECRET
  );
}

function toBase64Url(bytes: Uint8Array) {
  let binary = '';

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function fromBase64Url(value: string) {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const padding = normalized.length % 4;
  const padded = padding
    ? `${normalized}${'='.repeat(4 - padding)}`
    : normalized;
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes;
}

function parseCookieHeader(cookieHeader: string | null) {
  return (cookieHeader ?? '')
    .split(';')
    .map((part) => part.trim())
    .filter(Boolean)
    .reduce<Record<string, string>>((accumulator, part) => {
      const separatorIndex = part.indexOf('=');
      if (separatorIndex === -1) {
        return accumulator;
      }

      const key = decodeURIComponent(part.slice(0, separatorIndex).trim());
      const value = decodeURIComponent(part.slice(separatorIndex + 1).trim());
      accumulator[key] = value;
      return accumulator;
    }, {});
}

async function getHmacKey() {
  return crypto.subtle.importKey(
    'raw',
    textEncoder.encode(getAuthSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

function normalizeRole(role: unknown): AuthRole {
  return role === 'admin' ? 'admin' : 'user';
}

export function mapDbUserToAuthUser(
  row: Record<string, unknown>
): AuthenticatedUser {
  return {
    id: String(row.id ?? ''),
    name: String(row.fullName ?? row.email ?? 'User'),
    role: normalizeRole(row.role),
    email: row.email ? String(row.email) : undefined,
    phone: row.phone ? String(row.phone) : undefined,
    address: row.address ? String(row.address) : undefined,
    city: row.city ? String(row.city) : undefined,
    district: row.district ? String(row.district) : undefined,
    ward: row.ward ? String(row.ward) : undefined,
  };
}

export async function createAuthToken(user: AuthenticatedUser) {
  const issuedAt = Math.floor(Date.now() / 1000);
  const payload: AuthTokenPayload = {
    ...user,
    sub: user.id,
    iat: issuedAt,
    exp: issuedAt + TOKEN_TTL_SECONDS,
  };

  const payloadPart = toBase64Url(textEncoder.encode(JSON.stringify(payload)));
  const key = await getHmacKey();
  const signature = await crypto.subtle.sign(
    'HMAC',
    key,
    textEncoder.encode(payloadPart)
  );

  return `${payloadPart}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function verifyAuthToken(token: string | undefined | null) {
  if (!token) {
    return null;
  }

  const [payloadPart, signaturePart] = token.split('.');
  if (!payloadPart || !signaturePart) {
    return null;
  }

  try {
    const key = await getHmacKey();
    const signature = fromBase64Url(signaturePart);
    const verified = await crypto.subtle.verify(
      'HMAC',
      key,
      signature,
      textEncoder.encode(payloadPart)
    );

    if (!verified) {
      return null;
    }

    const payload = JSON.parse(
      textDecoder.decode(fromBase64Url(payloadPart))
    ) as AuthTokenPayload;

    if (!payload.sub || !payload.id || !payload.name) {
      return null;
    }

    if (
      typeof payload.exp !== 'number' ||
      payload.exp <= Math.floor(Date.now() / 1000)
    ) {
      return null;
    }

    return {
      id: payload.id,
      name: payload.name,
      role: normalizeRole(payload.role),
      email: payload.email,
      phone: payload.phone,
      address: payload.address,
      city: payload.city,
      district: payload.district,
      ward: payload.ward,
    } satisfies AuthenticatedUser;
  } catch {
    return null;
  }
}

export async function getAuthenticatedUserFromRequest(
  request: Request | NextRequest
) {
  const token =
    'cookies' in request
      ? (request.cookies.get(AUTH_COOKIE_NAME)?.value ?? null)
      : (parseCookieHeader(request.headers.get('cookie'))[AUTH_COOKIE_NAME] ??
        null);

  return verifyAuthToken(token);
}

export function buildAuthCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    maxAge: TOKEN_TTL_SECONDS,
    path: '/',
  };
}

export function applyAuthCookies(
  response: NextResponse,
  token: string,
  role: AuthRole
) {
  response.cookies.set(AUTH_COOKIE_NAME, token, buildAuthCookieOptions());
  response.cookies.set(AUTH_ROLE_COOKIE_NAME, role, {
    ...buildAuthCookieOptions(),
    httpOnly: true,
  });

  return response;
}

export function clearAuthCookies(response: NextResponse) {
  const expiredCookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 0,
  };

  response.cookies.set(AUTH_COOKIE_NAME, '', expiredCookieOptions);
  response.cookies.set(AUTH_ROLE_COOKIE_NAME, '', expiredCookieOptions);
  response.cookies.set('demo_token', '', { path: '/', maxAge: 0 });
  response.cookies.set('demo_role', '', { path: '/', maxAge: 0 });

  return response;
}
