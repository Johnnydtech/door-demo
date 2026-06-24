import { NextResponse, type NextRequest } from 'next/server';

// (R1: matcher protects the /admin page tree but excludes /api/admin/*.
// Anyone hitting /api/admin/users directly skips this entirely. The admin
// page is locked down — the API behind it isn't.)
export function middleware(request: NextRequest) {
  const accessToken = request.cookies.get('sb-access-token')?.value;
  if (!accessToken) {
    const signIn = request.nextUrl.clone();
    signIn.pathname = '/sign-in';
    signIn.searchParams.set('next', request.nextUrl.pathname);
    return NextResponse.redirect(signIn);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/dashboard/:path*', '/settings/:path*'],
};
