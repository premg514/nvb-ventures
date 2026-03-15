import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const { auth } = NextAuth(authConfig);

export async function middleware(request: NextRequest) {
  const session = await auth();
  const { pathname } = request.nextUrl;

  // Admin protection
  if (pathname.startsWith('/admin')) {
    if (!session || (session.user as any)?.role !== 'admin') {
      return NextResponse.redirect(new URL('/auth/signin', request.url));
    }
  }

  // Wishlist protection
  if (pathname.startsWith('/wishlist')) {
    if (!session) {
      return NextResponse.redirect(new URL('/auth/signin?callbackUrl=/wishlist', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/wishlist'],
};
