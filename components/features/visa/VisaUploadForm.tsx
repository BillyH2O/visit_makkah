"use client"

import { useRef, useState } from 'react'
import { FileText, Upload, X } from 'lucide-react'
import { useI18n } from '@/components/i18n/I18nProvider'
import WhatsAppLink from '@/components/ui/WhatsAppLink'
import { fieldClass, labelClass, submitClass, textareaClass } from '@/lib/form-styles'
import { MAX_UPLOAD_BYTES, UPLOAD_LIMIT_LABEL, UPLOAD_TYPES, formatSize } from '@/lib/upload-limits'
import { cn } from '@/lib/utils'

const DOCUMENTS = [
  "Passeport valide 6 mois après la date d'entrée",
  'Titre de séjour français valide',
  "Réservation d'hôtel ou certificat d'hébergement",
  "Billet d'avion aller-retour",
  'Assurance voyage pour tout le séjour',
]

export default function VisaUploadForm({ id }: { id?: string }) {
  const { t, number } = useI18n()
  const size = (bytes: number) => formatSize(bytes, t, number)
  const [phone, setPhone] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)
  const input = useRef<HTMLInputElement>(null)

  const total = files.reduce((sum, file) => sum + file.size, 0)
  const tooBig = total > MAX_UPLOAD_BYTES

  const addFiles = (list: FileList | null) => {
    const chosen = Array.from(list ?? [])
    const accepted = chosen.filter((file) => UPLOAD_TYPES.includes(file.type))
    setStatus('idle')
    setError(accepted.length < chosen.length ? 'Seuls les fichiers PDF, JPG et PNG sont acceptés.' : null)
    setFiles((current) => [...current, ...accepted.filter((file) => !current.some((f) => f.name === file.name && f.size === file.size))])
    // Permet de choisir à nouveau un fichier retiré
    if (input.current) input.current.value = ''
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (tooBig) return
    if (files.length === 0) {
      setError('Ajoutez au moins un document.')
      return
    }
    const form = e.currentTarget
    const data = new FormData(form)
    data.delete('picker')
    files.forEach((file) => data.append('files', file))
    setStatus('sending')
    setError(null)
    try {
      const res = await fetch('/api/visa/upload', { method: 'POST', body: data })
      if (!res.ok) {
        // Au-delà de la limite, c'est l'hébergeur qui répond, sans message lisible
        setError(res.status === 413 ? 'Vos fichiers dépassent 4,5 Mo au total.' : await res.text())
        setStatus('idle')
        return
      }
      form.reset()
      setPhone('')
      setFiles([])
      setStatus('sent')
    } catch {
      setError("L'envoi n'a pas marché. Vérifiez votre connexion et réessayez.")
      setStatus('idle')
    }
  }

  return (
    <div id={id} className="grid w-full max-w-5xl scroll-mt-28 items-start gap-5 font-body lg:grid-cols-[1.35fr_1fr]">
      <form onSubmit={handleSubmit} className="grid gap-4 rounded-xl bg-white p-6 sm:grid-cols-2 md:p-8">
        <div className="sm:col-span-2">
          <label htmlFor="visa-nom" className={labelClass}>{t('Nom complet')}</label>
          <input id="visa-nom" name="name" required maxLength={200} autoComplete="name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="visa-tel" className={labelClass}>{t('Numéro WhatsApp')}</label>
          <input id="visa-tel" name="phone" type="tel" maxLength={50} autoComplete="tel" placeholder="+33" value={phone} onChange={(e) => setPhone(e.target.value)} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="visa-email" className={labelClass}>{t('E-mail')}</label>
          <input id="visa-email" name="email" type="email" maxLength={200} autoComplete="email" required={!phone.trim()} className={fieldClass} />
        </div>
        <p className="-mt-2 text-xs text-stone-600 sm:col-span-2">{t('Au moins un des deux, pour vous répondre.')}</p>

        <div className="sm:col-span-2">
          <span className={labelClass}>{t('Vos documents')}</span>
          <label className="flex cursor-pointer flex-col items-center gap-1.5 rounded-lg border-2 border-dashed border-stone-300 px-4 py-6 text-center transition-colors focus-within:border-primary hover:border-primary">
            <Upload className="h-6 w-6 text-primary" aria-hidden />
            <span className="text-[15px] font-semibold text-ink">{t('Choisir des fichiers')}</span>
            <span className="text-sm text-stone-600">{t('PDF, JPG ou PNG, {limit} maximum au total', { limit: t(UPLOAD_LIMIT_LABEL) })}</span>
            <input ref={input} name="picker" type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => addFiles(e.target.files)} className="sr-only" />
          </label>
          {files.length > 0 && (
            <>
              <ul className="mt-3 divide-y divide-stone-200 rounded-lg border border-stone-200 text-sm">
                {files.map((file) => (
                  <li key={`${file.name}-${file.size}`} className="flex items-center gap-3 py-1.5 ps-3 pe-1.5">
                    <FileText className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                    <span className="min-w-0 flex-1 truncate">{file.name}</span>
                    <span className="shrink-0 text-stone-600">{size(file.size)}</span>
                    <button type="button" onClick={() => setFiles(files.filter((f) => f !== file))} aria-label={`${t('Retirer')} ${file.name}`} className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-stone-100">
                      <X className="h-4 w-4" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
              <p role={tooBig ? 'alert' : undefined} className={cn('mt-2 text-sm', tooBig ? 'text-red-700' : 'text-stone-600')}>
                {t('Total : {total} sur {limit}.', { total: size(total), limit: t(UPLOAD_LIMIT_LABEL) })}
                {tooBig && ` ${t("C'est trop lourd : retirez un fichier et faites un deuxième envoi, ou passez par WhatsApp.")}`}
              </p>
            </>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="visa-message" className={labelClass}>{t('Message (facultatif)')}</label>
          <textarea id="visa-message" name="message" rows={3} maxLength={5000} className={textareaClass} />
        </div>

        <div className="flex flex-col gap-3 sm:col-span-2">
          {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{t(error)}</p>}
          {status === 'sent' && (
            <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">{t('Vos documents sont bien envoyés. Nous vous recontactons rapidement.')}</p>
          )}
          <button type="submit" disabled={status === 'sending' || tooBig} className={submitClass}>
            {t(status === 'sending' ? 'Envoi...' : 'Envoyer mes documents')}
          </button>
        </div>
      </form>

      <aside className="rounded-xl bg-ink p-6 text-white md:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{t('À préparer')}</p>
        <h3 className="mt-3 font-display text-xl font-bold leading-snug">{t('Pour un visa Omra')}</h3>
        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-white/90">
          {DOCUMENTS.map((document) => (
            <li key={document} className="flex gap-2.5">
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {t(document)}
            </li>
          ))}
        </ul>
        <div className="mt-6 border-t border-white/20 pt-6">
          <p className="text-sm text-white/90">{t('Fichiers trop lourds, ou autre visa ?')}</p>
          <WhatsAppLink className="mt-3 w-full" message={t('Salam, je souhaite vous envoyer mes documents pour un visa.')}>{t('Passer par WhatsApp')}</WhatsAppLink>
        </div>
      </aside>
    </div>
  )
}
