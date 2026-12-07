import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const response = NextResponse.next()

  // Capture referral code from ?ref=CODE and persist in cookie
  const { searchParams } = request.nextUrl
  const ref = searchParams.get('ref')

  if (ref && ref.length >= 4 && ref.length <= 20 && /^[A-Z0-9]+$/i.test(ref)) {
    // Set cookie that lasts 30 days (affiliate attribution window)
    response.cookies.set('ref_code', ref.toUpperCase(), {
      maxAge: 60 * 60 * 24 * 30, // 30 days
      httpOnly: false, // readable by JS so register flow can pick it up
      sameSite: 'lax',
      path: '/',
    })
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
