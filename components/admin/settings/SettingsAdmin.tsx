"use client"

import { useState } from 'react'
import AdminHeader from '@/components/admin/common/AdminHeader'
import SaveButton from '@/components/admin/common/SaveButton'
import { useAdminSettings } from '@/hooks/useAdminSettings'

type Settings = ReturnType<typeof useAdminSettings>

export default function SettingsAdmin() {
  const settings = useAdminSettings()

  return (
    <div className="max-w-2xl">
      <AdminHeader title="Paramètres" description="Réglages du site et du paiement." />
      {settings.loading ? (
        <p className="py-8 text-center text-stone-600">Chargement…</p>
      ) : settings.error ? (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">Impossible de charger les paramètres. Rechargez la page.</p>
      ) : (
        <SettingsForm settings={settings} />
      )}
    </div>
  )
}

function SettingsForm({ settings }: { settings: Settings }) {
  const [videoSrc, setVideoSrc] = useState(settings.videoSrc)
  const [depositEnabled, setDepositEnabled] = useState(settings.depositEnabled)
  const [depositPercent, setDepositPercent] = useState(String(settings.depositPercent))
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('saving')
    try {
      await settings.updateVideoSrc(videoSrc)
      await settings.updateDepositEnabled(depositEnabled)
      await settings.updateDepositPercent(Number(depositPercent))
      setState('saved')
    } catch {
      setState('error')
    }
  }

  return (
    <form onSubmit={onSubmit} onChange={() => setState('idle')} className="space-y-4">
      <section className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
        <h2 className="mb-4 font-display text-lg font-bold">Vidéo de la page d&apos;accueil</h2>
        <label htmlFor="videoSrc" className="mb-1 block text-sm font-medium">Adresse de la vidéo</label>
        <input id="videoSrc" type="text" value={videoSrc} onChange={(e) => setVideoSrc(e.target.value)} placeholder="https://www.youtube.com/watch?v=…" className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary" />
        <p className="mt-1 text-xs text-stone-500">Lien YouTube ou autre source vidéo.</p>
      </section>

      <section className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6">
        <h2 className="mb-4 font-display text-lg font-bold">Acompte</h2>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" className="h-4 w-4 accent-primary" checked={depositEnabled} onChange={(e) => setDepositEnabled(e.target.checked)} />
          Demander seulement un acompte (hors visa et sadaqa, toujours payés en totalité)
        </label>
        <label htmlFor="depositPercent" className="mb-1 mt-4 block text-sm font-medium">Pourcentage de l&apos;acompte</label>
        <input id="depositPercent" type="number" min={1} max={100} required disabled={!depositEnabled} value={depositPercent} onChange={(e) => setDepositPercent(e.target.value)} className="w-32 px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary disabled:opacity-50" />
      </section>

      <div className="flex items-center gap-4">
        <SaveButton saving={state === 'saving'} />
        <p role="status" className={`text-sm ${state === 'error' ? 'text-red-700' : 'text-green-800'}`}>
          {state === 'saved' && 'Paramètres enregistrés.'}
          {state === 'error' && 'L’enregistrement a échoué. Réessayez.'}
        </p>
      </div>
    </form>
  )
}
