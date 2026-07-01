import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes = ['/feeds'];
const authRoutes = ['/login', '/register'];

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  const isProtected = pathname === '/' || protectedRoutes.some(r => pathname.startsWith(r));
  const isAuthRoute = authRoutes.some(r => pathname.startsWith(r));

  if (isProtected && !token) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/login';
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute && token) {
    const feedsUrl = request.nextUrl.clone();
    feedsUrl.pathname = '/feeds';
    return NextResponse.redirect(feedsUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/feeds/:path*', '/login', '/register'],
};
