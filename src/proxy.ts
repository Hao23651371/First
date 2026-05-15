import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyAuthToken, AUTH_COOKIE_NAME } from '@/lib/auth';

const ADMIN_PATHS = ['/admin'];
const PROTECTED_PATHS = ['/account', '/checkout', '/order-success'];
const AUTH_PATHS = ['/login', '/register'];

function matchesPrefix(pathname: string, prefixes: string[]) {
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value ?? null;
  const user = await verifyAuthToken(token);

  const isAuthenticated = user !== null;
  const isAdmin = user?.role === 'admin';

  // Redirect authenticated users away from login/register
  if (matchesPrefix(pathname, AUTH_PATHS) && isAuthenticated) {
    const destination = isAdmin ? '/admin' : '/';
    return NextResponse.redirect(new URL(destination, request.url));
  }

  // Protect /admin/* — must be authenticated AND admin
  if (matchesPrefix(pathname, ADMIN_PATHS)) {
    if (!isAuthenticated) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (!isAdmin) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  // Protect user-only pages — must be authenticated
  if (matchesPrefix(pathname, PROTECTED_PATHS) && !isAuthenticated) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Protect admin API routes
  if (pathname.startsWith('/api/admin')) {
    if (!isAuthenticated) {
      return new NextResponse(JSON.stringify({ message: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (!isAdmin) {
      return new NextResponse(JSON.stringify({ message: 'Forbidden' }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/account/:path*',
    '/account',
    '/checkout',
    '/checkout/:path*',
    '/order-success',
    '/login',
    '/register',
    '/api/admin/:path*',
  ],
};
