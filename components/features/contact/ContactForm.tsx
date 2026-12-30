import { useI18n } from '@/components/i18n/I18nProvider'
import { useContact } from '@/hooks/useContact'
import { fieldClass, labelClass, submitClass, textareaClass } from '@/lib/form-styles'

const ContactForm = () => {
  const { t } = useI18n()
  const { sending, status, sendContact } = useContact()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const get = (key: string) => String(data.get(key) || '')
    const res = await sendContact({
      lastName: get('lastName'),
      firstName: get('firstName'),
      email: get('email'),
      message: get('message'),
    })
    if (res.ok) form.reset()
  }

  return (
    <section className="rounded-xl bg-white p-6 md:p-8">
      <h2 className="font-display text-2xl font-bold text-ink">{t('Écrivez-nous')}</h2>
      <form className="mt-5 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="lastName" className={labelClass}>{t('Nom')}</label>
          <input id="lastName" name="lastName" required autoComplete="family-name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="firstName" className={labelClass}>{t('Prénom')}</label>
          <input id="firstName" name="firstName" required autoComplete="given-name" className={fieldClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className={labelClass}>{t('E-mail')}</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>{t('Message')}</label>
          <textarea id="message" name="message" required rows={6} className={textareaClass} />
        </div>
        <div className="flex flex-col gap-3 sm:col-span-2">
          {status === 'ok' && (
            <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">
              {t('Votre message est bien envoyé. Nous vous répondrons rapidement.')}
            </p>
          )}
          {status === 'error' && (
            <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {t("Le message n'est pas parti. Réessayez ou écrivez-nous sur WhatsApp.")}
            </p>
          )}
          <button type="submit" disabled={sending} className={submitClass}>{t(sending ? 'Envoi...' : 'Envoyer mon message')}</button>
        </div>
      </form>
    </section>
  )
}

export default ContactForm
