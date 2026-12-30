export const ADMIN_COOKIE = 'admin_auth'
export const SESSION_SECONDS = 60 * 60 * 8

/** Clé propre au serveur : changer le code PIN déconnecte tout le monde */
async function signingKey() {
  const pin = (process.env.ADMIN_PIN || '').trim()
  const secret = process.env.DATABASE_URL
  if (!pin || !secret) return null
  return crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(`admin-session|${pin}|${secret}`),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  )
}

const toHex = (buffer: ArrayBuffer) =>
  Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, '0')).join('')

/** Jeton de session signé : date d'expiration + signature */
export async function createSession() {
  const key = await signingKey()
  if (!key) throw new Error('Admin session secret not configured')
  const expires = String(Date.now() + SESSION_SECONDS * 1000)
  return `${expires}.${toHex(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(expires)))}`
}

export async function isValidSession(token: string | undefined) {
  const match = /^(\d{13})\.([0-9a-f]{64})$/.exec(token ?? '')
  if (!match || Number(match[1]) < Date.now()) return false
  const key = await signingKey()
  if (!key) return false
  const signature = Uint8Array.from(match[2].match(/../g)!, (hex) => parseInt(hex, 16))
  return crypto.subtle.verify('HMAC', key, signature, new TextEncoder().encode(match[1]))
}
