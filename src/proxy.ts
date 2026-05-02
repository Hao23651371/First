import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const currentUser = await getAuthenticatedUserFromRequest(request);

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    if (!currentUser) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    if (currentUser.role !== 'admin') {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    return NextResponse.next();
  }

  // Protect API routes (admin and orders endpoints)
  if (pathname.startsWith('/api/admin') || pathname.startsWith('/api/orders')) {
    if (!currentUser) {
      const response = new NextResponse(JSON.stringify({ message: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      });
      return response;
    }

    // For admin APIs, also check role
    if (pathname.startsWith('/api/admin')) {
      if (currentUser.role !== 'admin') {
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