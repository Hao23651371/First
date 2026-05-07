import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

/**
 * Route Protection Middleware (via Next.js Proxy)
 *
 * This proxy function runs on every request and enforces authentication/authorization rules.
 * It intercepts requests to:
 * - Admin pages (/admin/*)
 * - User pages (/account/*, /checkout/*)
 * - Auth pages (/login, /register)
 * - Protected APIs (/api/admin/*, /api/orders/*)
 *
 * @param request - Incoming HTTP request
 * @returns NextResponse with appropriate redirect or allow-through
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Extract user from JWT cookie
  const currentUser = await getAuthenticatedUserFromRequest(request);

  const isAuthPage = pathname === '/login' || pathname === '/register';
  const isUserProtectedPage =
    pathname.startsWith('/account') || pathname.startsWith('/checkout');

  // ============================================================================
  // ADMIN ROUTES - require authentication + admin role
  // ============================================================================
  if (pathname.startsWith('/admin')) {
    if (!currentUser) {
      // Not logged in → redirect to login
      return NextResponse.redirect(new URL('/login', request.url));
    }

    if (currentUser.role !== 'admin') {
      // Not admin → redirect to login (could also redirect to home)
      return NextResponse.redirect(new URL('/login', request.url));
    }

    // Admin user → allow access
    return NextResponse.next();
  }

  // ============================================================================
  // USER PROTECTED PAGES - require authentication only
  // ============================================================================
  if (isUserProtectedPage) {
    if (!currentUser) {
      // Not logged in → redirect to login with callback URL to return after auth
      return NextResponse.redirect(new URL('/login', request.url));
    }

    // Authenticated user → allow access
    return NextResponse.next();
  }

  // ============================================================================
  // AUTH PAGES - prevent already-logged-in users from re-accessing
  // ============================================================================
  if (isAuthPage && currentUser) {
    // User already logged in → redirect to dashboard
    const destination = currentUser.role === 'admin' ? '/admin' : '/';
    return NextResponse.redirect(new URL(destination, request.url));
  }

  // ============================================================================
  // PROTECTED API ROUTES
  // ============================================================================
  if (pathname.startsWith('/api/admin') || pathname.startsWith('/api/orders')) {
    if (!currentUser) {
      // API request without auth → 401 Unauthorized
      return new NextResponse(
        JSON.stringify({ message: 'Unauthorized' }),
        {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    // Admin APIs also require admin role
    if (pathname.startsWith('/api/admin')) {
      if (currentUser.role !== 'admin') {
        // API request without admin role → 403 Forbidden
        return new NextResponse(
          JSON.stringify({ message: 'Forbidden' }),
          {
            status: 403,
            headers: { 'Content-Type': 'application/json' },
          }
        );
      }
    }

    // Auth passed → allow request to continue to handler
    return NextResponse.next();
  }

  // ============================================================================
  // PUBLIC ROUTES - allow all requests
  // ============================================================================
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/account/:path*',
    '/checkout/:path*',
    '/login',
    '/register',
    '/api/admin/:path*',
    '/api/orders/:path*',
  ],
};
