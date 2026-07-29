import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
//🔥pour compatibilité avec le middleware utiliser importer npm bcryptjs au lieu de bcrypt dans auth.ts
export async function middleware(req: NextRequest) {
  const session = await auth();
  const isLoggedIn = !!session?.user;
  const isAdmin = session?.user?.role === 'ADMIN';

  const { pathname } = req.nextUrl;

  console.log('MIDDLEWARE:', pathname, isLoggedIn, isAdmin);

  // Protect /query
  if (pathname.startsWith('/query') && !isAdmin) {
    return NextResponse.redirect(new URL('/', req.nextUrl));
  }

  /* if (pathname.startsWith("/login") && isLoggedIn) {
      console.log('🎯 redirect login user from login to query')
    return NextResponse.redirect(new URL("/query", req.nextUrl));
  }
*/

  return NextResponse.next();
}

export const config = {
  matcher: ['/query/:path*', '/'],
};
