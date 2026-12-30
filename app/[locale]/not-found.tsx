"use client"

import { useI18n } from "@/components/i18n/I18nProvider"
import Link from "@/components/i18n/Link"
import { rich } from "@/components/i18n/rich"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import MotifFrame from "@/components/ui/MotifFrame"
import { Home, ArrowLeft } from "lucide-react"

export default function NotFound() {
  const { t } = useI18n()
  return (
    <div className="relative min-h-screen w-full font-sans dark:bg-black">
      <Navbar />
      <MotifFrame>
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          {/* 404 Number */}
          <div className="mb-8">
            <h1 className="text-9xl md:text-[12rem] font-bold text-primary/20 select-none">
              404
            </h1>
          </div>

          {/* Error Message */}
          <div className="mb-8">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">
              {t("Page introuvable")}
            </h2>
            <p className="text-lg md:text-xl text-black mb-2">
              {t("Désolé, la page que vous recherchez n'existe pas ou a été déplacée.")}
            </p>
            <p className="text-base text-stone-600">
              {t("Il se peut que l'URL soit incorrecte ou que la page ait été supprimée.")}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium shadow-lg hover:shadow-xl"
            >
              <Home className="w-5 h-5" />
              {t("Retour à l'accueil")}
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-white rounded-lg hover:bg-ink/90 transition-colors font-medium"
            >
              <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
              {t("Page précédente")}
            </button>
          </div>

          {/* Decorative Elements */}
          <div className="mt-16 pt-8 border-t border-secondary/20">
            <p className="text-sm text-gray-500">
              {rich(t("Si vous pensez qu'il s'agit d'une erreur, {contact}"), {
                contact: <Link href="/contact" className="text-primary hover:text-primary/80 underline">{t("contactez-nous")}</Link>,
              })}
            </p>
          </div>
        </div>
      </div>

      </MotifFrame>

      <div className="w-full bg-ink relative z-10">
        <Footer />
      </div>
    </div>
  )
}

