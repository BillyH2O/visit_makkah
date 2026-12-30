import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { ADMIN_COOKIE, isValidSession } from '@/lib/admin-auth'
import { DEFAULT_LOCALE, stripLocale } from '@/lib/i18n/config'

const isProtected = (pathname: string) => /^\/(admin|api)(\/|$)/.test(pathname)

/** Le français n'a pas de préfixe dans l'adresse : /visa affiche la page /fr/visa */
function localize(req: NextRequest) {
  const { pathname } = req.nextUrl
  const url = req.nextUrl.clone()
  if (/^\/(en|ar)(\/|$)/.test(pathname)) return NextResponse.next()
  if (new RegExp(`^/${DEFAULT_LOCALE}(/|$)`).test(pathname)) {
    // Une seule adresse par page, pour Google
    url.pathname = stripLocale(pathname)
    return NextResponse.redirect(url, 308)
  }
  url.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  if (!isProtected(pathname)) return localize(req)

  if (pathname === '/admin/login' || pathname === '/api/admin/auth') {
    return NextResponse.next()
  }

  if (await isValidSession(req.cookies.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.next()
  }

  if (pathname.startsWith('/api/')) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const loginUrl = req.nextUrl.clone()
  loginUrl.pathname = '/admin/login'
  loginUrl.searchParams.set('redirect', pathname)
  return NextResponse.redirect(loginUrl)
}

export const config = {
  matcher: [
    // Les outils de diagnostic Stripe montrent des données clients ; le webhook lui-même reste ouvert à Stripe
    '/admin/:path*',
    '/api/admin/:path*',
    '/api/webhooks/stripe/:path+',
    // Toutes les pages, sauf les API et les fichiers (images, sitemap.xml…)
    '/((?!api(?:/|$)|_next/|_vercel/|.*\\.[^/]*$).*)',
  ],
}
