import type { Metadata } from 'next'
import { COMPANY, LEGAL_PATHS } from '@/lib/legal/company'
import { LegalLink, LegalPageShell, LegalSection, LegalUpdated } from '@/components/legal/LegalPageShell'
import { CookiePreferencesButton } from '@/components/legal/CookiePreferencesButton'
import { rich } from '@/components/i18n/rich'
import { pageMetadata } from '@/lib/i18n/metadata'
import { getI18n } from '@/lib/i18n/server'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await getI18n(params), {
    path: LEGAL_PATHS.cookies,
    title: 'Politique cookies',
    description: 'Politique cookies de Visit Makkah.',
  })
}

export default async function PolitiqueCookies({ params }: Props) {
  const i18n = await getI18n(params)
  const { t } = i18n
  return (
    <LegalPageShell title={t('POLITIQUE COOKIES')} subtitle={`${t('Dernière mise à jour')} : ${t(COMPANY.lastUpdated)}`}>
      <LegalSection title={t('1. Cookies nécessaires')}>
        <p>{t('Session, tunnel de paiement Stripe, espace admin et mémorisation de votre choix cookies (6 mois). Pas de consentement requis.')}</p>
      </LegalSection>
      <LegalSection title={t('2. Cookies optionnels')}>
        <p>{t('Mesure des visites par Google, chargée avec Google Tag Manager. Le script de Google est présent sur chaque page, mais aucun de ces cookies n’est déposé avant que vous ayez accepté. Sans votre accord, Google reçoit seulement des signaux techniques sans cookie (page ouverte, type d’appareil). Si vous refusez, le site fonctionne de la même façon.')}</p>
        <p>{rich(t('Vous pouvez {link}. Si vous retirez votre accord, les cookies de mesure sont effacés.'), { link: <CookiePreferencesButton>{t('changer d’avis à tout moment')}</CookiePreferencesButton> })}</p>
      </LegalSection>
      <LegalSection title={t('3. Documents liés')}>
        <p>{rich('{link} · {link2} · {link3}', { link: <LegalLink href={LEGAL_PATHS.privacy}>{t('Confidentialité')}</LegalLink>, link2: <LegalLink href={LEGAL_PATHS.mentions}>{t('Mentions')}</LegalLink>, link3: <LegalLink href={LEGAL_PATHS.cgv}>{t('CGV')}</LegalLink> })}</p>
        <p className="text-sm text-gray-500">{COMPANY.email}</p>
      </LegalSection>
      <LegalUpdated i18n={i18n} />
    </LegalPageShell>
  )
}
