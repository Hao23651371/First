import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
<<<<<<< HEAD
    const role = request.cookies.get('demo_role')?.value;

    if (role !== 'admin') {
      return NextResponse.redirect(new URL('/login', request.url));
    }
=======
    const token = request.cookies.get('auth_token')?.value;
    const userRole = request.cookies.get('user_role')?.value;
    
    // If no token, redirect to login
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    
    // If token exists but not admin role, redirect to home
    if (userRole !== 'admin') {
      return NextResponse.redirect(new URL('/', request.url));
    }
    
    // Admin token, allow access
    return NextResponse.next();
>>>>>>> 792a56d (feat: implement complete auth system with user/admin roles)
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};