import type { Metadata } from 'next'
import { COMPANY, LEGAL_PATHS } from '@/lib/legal/company'
import { LegalLink, LegalPageShell, LegalSection, LegalUpdated } from '@/components/legal/LegalPageShell'
import { rich } from '@/components/i18n/rich'
import { pageMetadata } from '@/lib/i18n/metadata'
import { getI18n } from '@/lib/i18n/server'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await getI18n(params), {
    path: LEGAL_PATHS.privacy,
    title: 'Politique de confidentialité',
    description: 'Politique de confidentialité de Visit Makkah : données, visas, Stripe, droits RGPD.',
  })
}

export default async function PolitiqueConfidentialite({ params }: Props) {
  const i18n = await getI18n(params)
  const { t } = i18n
  return (
    <LegalPageShell
      title={t('POLITIQUE DE CONFIDENTIALITÉ')}
      subtitle={`${t('Dernière mise à jour')} : ${t(COMPANY.lastUpdated)}`}
    >
      <LegalSection title={t('1. Responsable du traitement')}>
        <p>{rich(t('{legalName} (company number {companyNumber}), {registeredOffice} — {link}'), { link: <a href={`mailto:${COMPANY.email}`} className="text-primary underline">{COMPANY.email}</a>, legalName: COMPANY.legalName, companyNumber: COMPANY.companyNumber, registeredOffice: COMPANY.registeredOffice })}</p>
      </LegalSection>

      <LegalSection title={t('2. Données collectées')}>
        <ul className="list-disc list-inside space-y-2">
          <li>{t('Identité et coordonnées (nom, e-mail, téléphone, adresse)')}</li>
          <li>{t('Données de commande / réservation et paiement (via Stripe ; pas de numéro de carte stocké chez nous)')}</li>
          <li>{t('Documents transmis pour un visa (passeport, titre de séjour, photos) — données d’identification, parfois biométriques au sens large, traitées uniquement pour la formalité demandée')}</li>
          <li>{t('Messages de contact, WhatsApp, e-mail')}</li>
          <li>{t('Données techniques (IP, logs) et cookies nécessaires')}</li>
          <li>{t('Mesure des visites par Google ; les cookies de mesure, seulement avec votre accord')}</li>
        </ul>
      </LegalSection>

      <LegalSection title={t('3. Finalités et bases légales')}>
        <ul className="list-disc list-inside space-y-2">
          <li>{t('Exécution du contrat : services à l’arrivée en Arabie saoudite (accompagnement, transport local, visites, assistance), sadaqa, traitement de visa')}</li>
          <li>{t('Obligation légale : facturation et obligations comptables')}</li>
          <li>{t('Intérêt légitime : sécurité, prévention de la fraude, réponse aux messages')}</li>
          <li>{t('Consentement : cookies optionnels et communications marketing')}</li>
        </ul>
      </LegalSection>

      <LegalSection title={t('4. Durées')}>
        <ul className="list-disc list-inside space-y-2">
          <li>{t('Commandes / factures : 10 ans')}</li>
          <li>{t('Dossiers visa : le temps du traitement puis 2 ans, sauf obligation plus longue')}</li>
          <li>{t('Contact : 3 ans après le dernier échange')}</li>
          <li>{t('Logs : 12 mois — choix cookies : 6 mois')}</li>
        </ul>
      </LegalSection>

      <LegalSection title={t('5. Destinataires et transferts')}>
        <p>{t('Destinataires : équipe Visit Makkah, Vercel (hébergement), Stripe (paiement), Google (mesure des visites, seulement avec votre accord), prestataires e-mail, autorités saoudiennes et prestataires locaux nécessaires au visa, au transport ou à l’accompagnement sur place.')}</p>
        <p>{t('Le Royaume-Uni bénéficie d’une décision d’adéquation de la Commission européenne. Le transfert de documents d’identité vers l’Arabie saoudite est nécessaire à l’exécution de la prestation de visa. Il repose sur l’article 49.1.b du RGPD (exécution du contrat) et, lorsque c’est possible, sur des garanties contractuelles. Stripe, Vercel et Google peuvent traiter des données aux États-Unis (clauses types / Data Privacy Framework).')}</p>
      </LegalSection>

      <LegalSection title={t('6. Vos droits')}>
        <p>{t('Accès, rectification, effacement, limitation, opposition, portabilité : {email}. Réclamation : CNIL (www.cnil.fr) pour les personnes concernées dans l’UE ; Information Commissioner’s Office (ICO, www.ico.org.uk) s’agissant du responsable établi au Royaume-Uni.', { email: COMPANY.email })}</p>
      </LegalSection>

      <LegalSection title={t('7. Cookies')}>
        <p>{rich(t('Voir la {link}.'), { link: <LegalLink href={LEGAL_PATHS.cookies}>{t('politique cookies')}</LegalLink> })}</p>
      </LegalSection>

      <LegalUpdated i18n={i18n} />
    </LegalPageShell>
  )
}
