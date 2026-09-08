import { NextRequest, NextResponse } from 'next/server';

const PUBLIC_PATHS = ['/', '/auth'];

function isPublicPath(pathname: string) {
  if (PUBLIC_PATHS.includes(pathname)) return true;
  if (pathname === '/blog' || pathname.startsWith('/blog/')) return true;
  return false;
}

// Unverified decode for UX-layer routing only (avoids an admin-shell flash
// before the layout's server-validated `/auth/profile` check runs). The real
// security boundary is that server check plus the API's RolesGuard.
function decodeJwtRole(token: string): string | undefined {
  try {
    const payload = token.split('.')[1];
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const json = atob(base64);
    return (JSON.parse(json) as { role?: string }).role;
  } catch {
    return undefined;
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const accessToken = request.cookies.get('accessToken')?.value;
  const hasSession = Boolean(accessToken || request.cookies.get('refreshToken')?.value);

  const isPublic = isPublicPath(pathname);

  if (!isPublic && !hasSession) {
    const url = request.nextUrl.clone();
    url.pathname = '/auth';
    return NextResponse.redirect(url);
  }

  if (pathname === '/auth' && hasSession) {
    const url = request.nextUrl.clone();
    url.pathname = '/datasets';
    return NextResponse.redirect(url);
  }

  if (pathname.startsWith('/admin') && accessToken && decodeJwtRole(accessToken) !== 'admin') {
    const url = request.nextUrl.clone();
    url.pathname = '/datasets';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
