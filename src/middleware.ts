import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { AUTH_KEYS } from './lib/cookies';

const publicRoutes = ['/', '/login', '/edit'];
const authRoutes = ['/login'];

export function middleware(request: NextRequest) {
  const accessToken = request.cookies.get(AUTH_KEYS.ACCESS_TOKEN);
  const refreshToken = request.cookies.get(AUTH_KEYS.REFRESH_TOKEN);
  const isPublicRoute = publicRoutes.includes(request.nextUrl.pathname);
  const isAuthRoute = authRoutes.includes(request.nextUrl.pathname);

  if (isPublicRoute) {
    return NextResponse.next();
  }

  if (!accessToken?.value && !refreshToken?.value && !isPublicRoute) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (accessToken?.value && refreshToken?.value && isAuthRoute) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};