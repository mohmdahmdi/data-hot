import { NextRequest, NextResponse } from 'next/server';

const PUBLIC_PATHS = ['/', '/auth'];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasSession = Boolean(
    request.cookies.get('accessToken')?.value || request.cookies.get('refreshToken')?.value,
  );

  const isPublicPath = PUBLIC_PATHS.includes(pathname);

  if (!isPublicPath && !hasSession) {
    const url = request.nextUrl.clone();
    url.pathname = '/auth';
    return NextResponse.redirect(url);
  }

  if (pathname === '/auth' && hasSession) {
    const url = request.nextUrl.clone();
    url.pathname = '/datasets';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
