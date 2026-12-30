import type { Metadata } from 'next'
import { COMPANY, LEGAL_PATHS } from '@/lib/legal/company'
import { LegalLink, LegalPageShell, LegalSection, LegalUpdated } from '@/components/legal/LegalPageShell'
import { rich } from '@/components/i18n/rich'
import { pageMetadata } from '@/lib/i18n/metadata'
import { getI18n } from '@/lib/i18n/server'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await getI18n(params), {
    path: LEGAL_PATHS.mentions,
    title: 'Mentions légales',
    description: 'Mentions légales de Visit Makkah : éditeur britannique, hébergeur et informations légales.',
  })
}

export default async function MentionsLegales({ params }: Props) {
  const i18n = await getI18n(params)
  const { t, ltr } = i18n
  return (
    <LegalPageShell title={t('MENTIONS LÉGALES')} subtitle={t('Informations légales concernant Visit Makkah')}>
      <LegalSection title={t('1. Éditeur du site')}>
        <p>{t('Le site {siteHost} est édité par :', { siteHost: COMPANY.siteHost })}</p>
        <ul className="list-none space-y-1 ml-0">
          <li><strong>{t('Nom commercial :')}</strong> {COMPANY.tradeName}</li>
          <li><strong>{t('Raison sociale :')}</strong> {COMPANY.legalName}</li>
          <li><strong>{t('Forme juridique :')}</strong> {t(COMPANY.legalForm)}</li>
          <li><strong>{t('Company number :')}</strong> {COMPANY.companyNumber}</li>
          <li><strong>{t('Immatriculation :')}</strong> {rich(t('{registry} — {link}'), { link: <a href={COMPANY.registryUrl} className="text-primary underline" target="_blank" rel="noopener noreferrer">{t('fiche publique')}</a>, registry: t(COMPANY.registry) })}</li>
          <li><strong>{t('Date d’immatriculation :')}</strong> {t(COMPANY.incorporatedOn)}</li>
          <li><strong>{t('Siège social (registered office) :')}</strong> {COMPANY.registeredOffice}</li>
          <li><strong>{t('Activité :')}</strong> {t(COMPANY.activity)}</li>
          <li><strong>{t('Email :')}</strong> <a href={`mailto:${COMPANY.email}`} className="text-primary underline">{COMPANY.email}</a></li>
          <li><strong>{t('Téléphone / WhatsApp :')}</strong> <a href={`tel:${COMPANY.phoneTel}`} className="text-primary underline">{ltr(COMPANY.phoneDisplay)}</a></li>
        </ul>
        <p>{t('La société n’est pas un opérateur de voyages immatriculé en France (pas de numéro Atout France — IM). Elle ne propose pas l’organisation de voyages au départ de la France : les prestations concernent l’accompagnement et les services sur place, à l’arrivée en Arabie saoudite.')}</p>
      </LegalSection>

      <LegalSection title={t('2. Directeur de la publication')}>
        <p>{t('Le directeur de la publication est {publicationDirector}.', { publicationDirector: COMPANY.publicationDirector })}</p>
      </LegalSection>

      <LegalSection title={t('3. Hébergement')}>
        <p>{rich(t('{host} — {address} — {link}'), { link: <a href={COMPANY.host.url} className="text-primary underline" target="_blank" rel="noopener noreferrer">{COMPANY.host.url}</a>, host: COMPANY.host.name, address: t(COMPANY.host.address) })}</p>
      </LegalSection>

      <LegalSection title={t('4. Propriété intellectuelle')}>
        <p>{t('L’ensemble du contenu du site est protégé. Toute reproduction non autorisée est interdite sans accord écrit de {legalName}.', { legalName: COMPANY.legalName })}</p>
      </LegalSection>

      <LegalSection title={t('5. Données personnelles')}>
        <p>{rich(t('Les traitements sont décrits dans la {link}.'), { link: <LegalLink href={LEGAL_PATHS.privacy}>{t('politique de confidentialité')}</LegalLink> })}</p>
      </LegalSection>

      <LegalSection title={t('6. Cookies')}>
        <p>{rich(t('Cookies nécessaires au fonctionnement uniquement, sauf consentement pour d’éventuels cookies optionnels. Détail : {link}.'), { link: <LegalLink href={LEGAL_PATHS.cookies}>{t('politique cookies')}</LegalLink> })}</p>
      </LegalSection>

      <LegalSection title={t('7. Conditions de vente')}>
        <p>{rich(t('Les prestations proposées sur le site sont régies par les {link}.'), { link: <LegalLink href={LEGAL_PATHS.cgv}>{t('conditions générales de vente')}</LegalLink> })}</p>
      </LegalSection>

      <LegalSection title={t('8. Droit applicable')}>
        <p>{t('Le site et le contrat sont régis par le droit anglais, sous réserve des dispositions impératives applicables aux consommateurs dans leur pays de résidence (notamment dans l’Union européenne).')}</p>
      </LegalSection>

      <LegalUpdated i18n={i18n} />
    </LegalPageShell>
  )
}
