"use client"

import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useRef, useState } from 'react'

function AdminLoginContent() {
  const router = useRouter()
  const params = useSearchParams()
  const target = params.get('redirect') ?? ''
  const redirect = /^\/admin(\/|$)/.test(target) ? target : '/admin'

  const [digits, setDigits] = useState<string[]>(['', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputsRef = useRef<Array<HTMLInputElement | null>>([null, null, null, null])

  useEffect(() => {
    // Focus first input on mount
    inputsRef.current[0]?.focus()
  }, [])

  const handleChange = (idx: number, val: string) => {
    const d = val.replace(/\D/g, '').slice(0, 1)
    const next = [...digits]
    next[idx] = d
    setDigits(next)
    if (d && idx < 3) {
      inputsRef.current[idx + 1]?.focus()
    }
  }

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      const prevIdx = idx - 1
      const next = [...digits]
      next[prevIdx] = ''
      setDigits(next)
      inputsRef.current[prevIdx]?.focus()
      e.preventDefault()
    }
    if (e.key === 'ArrowLeft' && idx > 0) inputsRef.current[idx - 1]?.focus()
    if (e.key === 'ArrowRight' && idx < 3) inputsRef.current[idx + 1]?.focus()
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4)
    if (!text) return
    e.preventDefault()
    const next = ['', '', '', '']
    for (let i = 0; i < text.length; i++) next[i] = text[i]
    setDigits(next)
    const lastIdx = Math.min(text.length, 4) - 1
    inputsRef.current[lastIdx]?.focus()
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const pin = digits.join('')
    if (pin.length !== 4) {
      setError('Veuillez saisir 4 chiffres')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin }),
      })
      if (!res.ok) {
        const txt = await res.text()
        throw new Error(txt || 'Code incorrect')
      }
      router.replace(redirect)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Code incorrect'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#F7F5F1] p-6 font-body text-ink">
      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-xl border border-stone-200 bg-white p-8">
        <p className="font-display text-lg font-bold">Visit <span className="text-primary">Makkah</span></p>
        <h1 className="mb-6 mt-1 font-display text-2xl font-bold">Administration</h1>
        <p id="pin-label" className="mb-2 text-sm font-medium">Code à 4 chiffres</p>
        <div role="group" aria-labelledby="pin-label" className="flex items-center justify-between gap-3">
          {digits.map((val, idx) => (
            <input
              key={idx}
              ref={(el) => { inputsRef.current[idx] = el }}
              aria-label={`Chiffre ${idx + 1}`}
              type="password"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={val}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={handlePaste}
              className="h-14 w-full min-w-0 text-center text-2xl rounded-lg border border-stone-300 bg-white outline-none focus:border-primary"
              placeholder="•"
            />
          ))}
        </div>
        <button
          type="submit"
          disabled={loading}
          className="mt-5 h-12 w-full rounded-lg bg-primary font-semibold text-ink hover:bg-primary/90 disabled:opacity-50"
        >
          {loading ? 'Connexion…' : 'Se connecter'}
        </button>
        {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      </form>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen w-full flex items-center justify-center p-6">Chargement…</div>}>
      <AdminLoginContent />
    </Suspense>
  )
}
