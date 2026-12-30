import type { Metadata } from 'next'
import { COMPANY, LEGAL_PATHS, FREE_CANCELLATION_HOURS } from '@/lib/legal/company'
import { LegalLink, LegalPageShell, LegalSection, LegalUpdated } from '@/components/legal/LegalPageShell'
import { rich } from '@/components/i18n/rich'
import { pageMetadata } from '@/lib/i18n/metadata'
import { getI18n } from '@/lib/i18n/server'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await getI18n(params), {
    path: LEGAL_PATHS.cgv,
    title: 'Conditions générales de vente',
    description: 'CGV Visit Makkah : services à l’arrivée en Arabie saoudite, paiement, visas, annulation.',
  })
}

export default async function CgvPage({ params }: Props) {
  const i18n = await getI18n(params)
  const { t, ltr } = i18n
  return (
    <LegalPageShell
      title={t('CONDITIONS GÉNÉRALES DE VENTE')}
      subtitle={`${t('Dernière mise à jour')} : ${t(COMPANY.lastUpdated)}`}
    >
      <LegalSection title={t('1. Objet')}>
        <p>{t('Les présentes CGV régissent les prestations proposées sur {siteHost} par {legalName} : accompagnement et services à l’arrivée en Arabie saoudite (transport local, visites, assistance sur place), demandes de visa et sadaqa.', { siteHost: COMPANY.siteHost, legalName: COMPANY.legalName })}</p>
        <p>{t('{legalName} n’organise pas de voyages au départ de la France et n’est pas un opérateur de voyages immatriculé Atout France. Le client réserve et assume son transport international (vols, etc.) par ses propres moyens. Les prestations Visit Makkah commencent à l’arrivée dans le pays.', { legalName: COMPANY.legalName })}</p>
        <p>{t('Toute commande implique l’acceptation des présentes CGV.')}</p>
      </LegalSection>

      <LegalSection title={t('2. Prestataire')}>
        <p>{t('{legalName} — company number {companyNumber} — {registeredOffice} — {email} — {phoneDisplay}.', { legalName: COMPANY.legalName, companyNumber: COMPANY.companyNumber, registeredOffice: COMPANY.registeredOffice, email: COMPANY.email, phoneDisplay: ltr(COMPANY.phoneDisplay) })}</p>
      </LegalSection>

      <LegalSection title={t('3. Commande et paiement')}>
        <p>{t('Les prix sont indiqués en euros TTC. Le paiement s’effectue en ligne via Stripe. La commande n’est ferme qu’après confirmation du paiement et, le cas échéant, validation des documents de visa.')}</p>
      </LegalSection>

      <LegalSection title={t('4. Visas et documents')}>
        <p>{t('Visit Makkah transmet les dossiers aux autorités compétentes mais ne garantit pas l’obtention d’un visa, qui relève de la décision souveraine de l’Arabie saoudite. Un refus d’autorité n’ouvre pas automatiquement droit à remboursement des frais déjà engagés auprès des tiers, hors dispositions impératives.')}</p>
      </LegalSection>

      <LegalSection title={t('5. Dates, modification, annulation')}>
        <p>{t('Les prestations sur place sont liées à des dates. Toute modification est soumise à disponibilité et peut entraîner des frais. Pour les formules et les services, une annulation faite au moins {hours} heures avant le début de la prestation est remboursée. Passé ce délai, tout ou partie des sommes versées peut être conservé, correspondant aux frais déjà engagés. Les réservations d’hôtel suivent les conditions d’annulation de l’établissement ; les visas suivent le § 4.', { hours: FREE_CANCELLATION_HOURS })}</p>
      </LegalSection>

      <LegalSection title={t('6. Droit de rétractation')}>
        <p>{t('Les services d’hébergement, de transport, de restauration ou de loisirs fournis à une date ou selon une périodicité déterminée sont en principe exclus du droit de rétractation (droit de la consommation de l’UE / du Royaume-Uni). Les règles d’annulation du § 5 s’appliquent alors. Les consommateurs établis dans l’UE conservent le bénéfice des dispositions impératives de leur pays de résidence.')}</p>
      </LegalSection>

      <LegalSection title={t('7. Responsabilité')}>
        <p>{t('Visit Makkah s’engage à une obligation de moyens pour l’accompagnement et les services à l’arrivée. Elle n’est pas responsable de l’organisation du voyage au départ du pays du client, des faits des autorités, des retards aériens, des cas de force majeure ou d’un manquement du pèlerin aux règles locales.')}</p>
      </LegalSection>

      <LegalSection title={t('8. Données personnelles')}>
        <p>{rich(t('Voir la {link}.'), { link: <LegalLink href={LEGAL_PATHS.privacy}>{t('politique de confidentialité')}</LegalLink> })}</p>
      </LegalSection>

      <LegalSection title={t('9. Réclamations et litiges')}>
        <p>{rich(t('Réclamation préalable : {email}. Le consommateur de l’Union européenne peut saisir la plateforme RLL : {link} .'), { link: <a href="https://ec.europa.eu/consumers/odr" className="text-primary underline" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/consumers/odr</a>, email: COMPANY.email })}</p>
        <p>{t('Droit anglais, sous réserve des droits impératifs du consommateur dans son pays de résidence.')}</p>
      </LegalSection>

      <LegalUpdated i18n={i18n} />
    </LegalPageShell>
  )
}
