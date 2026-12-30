import { createHash, timingSafeEqual } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE, SESSION_SECONDS, createSession } from '@/lib/admin-auth'
import { prisma } from '@/lib/prisma'

const MAX_FAILURES = 5
const WINDOW_MS = 15 * 60 * 1000

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  path: '/',
  secure: process.env.NODE_ENV === 'production',
}

const digest = (value: string) => createHash('sha256').update(value).digest()

export async function POST(req: NextRequest) {
  const { pin } = (await req.json().catch(() => ({}))) as { pin?: unknown }
  const expected = (process.env.ADMIN_PIN || '').trim()

  if (expected.length !== 4) {
    return new NextResponse('Code administrateur non configuré', { status: 500 })
  }

  // Un code à 4 chiffres se devine vite : 5 essais par quart d'heure et par adresse
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  const key = `adminLogin:${digest(ip).toString('hex').slice(0, 32)}`
  const attempt = await prisma.siteSetting.findUnique({ where: { key } })
  const [count, since] = (attempt?.value ?? '0:0').split(':').map(Number)
  const recent = Date.now() - since < WINDOW_MS
  if (recent && count >= MAX_FAILURES) {
    return new NextResponse('Trop d’essais. Réessayez dans 15 minutes.', { status: 429 })
  }

  if (typeof pin !== 'string' || !timingSafeEqual(digest(pin), digest(expected))) {
    const value = recent ? `${count + 1}:${since}` : `1:${Date.now()}`
    await prisma.siteSetting.upsert({ where: { key }, create: { key, value }, update: { value } })
    return new NextResponse('Code incorrect', { status: 401 })
  }

  if (attempt) await prisma.siteSetting.deleteMany({ where: { key } })
  const res = NextResponse.json({ ok: true })
  res.cookies.set(ADMIN_COOKIE, await createSession(), { ...cookieOptions, maxAge: SESSION_SECONDS })
  return res
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(ADMIN_COOKIE, '', { ...cookieOptions, maxAge: 0 })
  return res
}
