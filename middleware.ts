import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  console.log('Middleware processing:', pathname);
  
  // REDIRECT /en to root
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const newPath = pathname.replace('/en', '') || '/';
    console.log('Redirecting /en to:', newPath);
    const newUrl = new URL(newPath, request.url);
    return NextResponse.redirect(newUrl);
  }
  
  // Handle root path
  if (pathname === '/') {
    const token = request.cookies.get('auth-token')?.value;
    if (token) {
      console.log('Authenticated user at root, redirecting to dashboard');
      return NextResponse.redirect(new URL('/dashboard', request.url));
    } else {
      console.log('Unauthenticated user at root, redirecting to login');
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }
  
  // Skip middleware for static files and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }
  
  // Simple authentication check
  const token = request.cookies.get('auth-token')?.value;
  
  // Protected routes
  const protectedRoutes = ['/dashboard', '/alerts', '/analytics', '/operations', '/personnel', '/settings', '/maps'];
  
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname === route || pathname.startsWith(`${route}/`)
  );
  
  // If accessing protected route without token, redirect to login
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    loginUrl.searchParams.set('reason', 'auth_required');
    console.log('Redirecting to login:', pathname);
    return NextResponse.redirect(loginUrl);
  }
  
  // If authenticated and trying to access login, redirect to dashboard
  if (token && pathname === '/login') {
    console.log('Redirecting authenticated user to dashboard');
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
};