import type { ReactNode } from 'react'
import Link from '@/components/i18n/Link'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import MotifFrame from '@/components/ui/MotifFrame'
import { SectionTitle } from '@/components/ui/SectionTitle'
import type { I18n } from '@/lib/i18n/translate'
import { COMPANY } from '@/lib/legal/company'

export function LegalPageShell({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <div className="relative min-h-screen w-full font-sans dark:bg-black">
      <Navbar />
      <MotifFrame>
      <section className="w-full max-w-4xl mx-auto px-5 md:px-16 xl:px-8 py-16 mt-16">
        <div className="w-full flex flex-col items-center justify-center gap-16">
          <SectionTitle as="h1" label="Informations" title={title} text={subtitle} />
          <div className="w-full space-y-8 text-black dark:text-white leading-relaxed">{children}</div>
        </div>
      </section>
      </MotifFrame>
      <div className="w-full bg-ink">
        <Footer />
      </div>
    </div>
  )
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

export function LegalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-primary underline">
      {children}
    </Link>
  )
}

export function LegalUpdated({ i18n: { t, locale } }: { i18n: I18n }) {
  return (
    <p className="text-sm text-gray-500 pt-4 border-t border-gray-200">
      {t('Dernière mise à jour')} : {t(COMPANY.lastUpdated)}
      {locale !== 'fr' && <span className="block pt-2">{t('Cette page est traduite du français. En cas de différence, la version française fait foi.')}</span>}
    </p>
  )
}
