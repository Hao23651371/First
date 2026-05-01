import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    const token = request.cookies.get('auth_token')?.value;
    const role = request.cookies.get('user_role')?.value;

    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    if (role !== 'admin') {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    return NextResponse.next();
  }

  // Protect API routes (admin and orders endpoints)
  if (pathname.startsWith('/api/admin') || pathname.startsWith('/api/orders')) {
    const token = request.cookies.get('auth_token')?.value;

    if (!token) {
      const response = new NextResponse(JSON.stringify({ message: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      });
      return response;
    }

    // For admin APIs, also check role
    if (pathname.startsWith('/api/admin')) {
      const role = request.cookies.get('user_role')?.value;
      if (role !== 'admin') {
        const response = new NextResponse(JSON.stringify({ message: 'Forbidden' }), {
          status: 403,
          headers: { 'Content-Type': 'application/json' }
        });
        return response;
      }
    }

    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*', '/api/orders/:path*'],
};