"use client"

import { useEffect, useState } from 'react'
import AdminNav, { ADMIN_SECTIONS, type AdminSection } from '@/components/admin/AdminNav'
import OverviewAdmin from '@/components/admin/OverviewAdmin'
import OffresAdmin from '@/components/admin/offres/OffresAdmin'
import RequestPanel from '@/components/admin/requests/RequestPanel'
import RequestsAdmin from '@/components/admin/requests/RequestsAdmin'
import SettingsAdmin from '@/components/admin/settings/SettingsAdmin'
import { useAdminRequests } from '@/hooks/useAdminRequests'

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState<AdminSection>('overview')
  const [openId, setOpenId] = useState<string | null>(null)
  const { data, error, refresh, update, remove } = useAdminRequests()

  // La section reste dans l'adresse : recharger ou revenir en arrière garde la bonne page
  useEffect(() => {
    const read = () => {
      const section = ADMIN_SECTIONS.find(({ id }) => `#${id}` === window.location.hash)
      setActiveSection(section?.id ?? 'overview')
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])

  const goTo = (section: AdminSection) => {
    window.location.hash = section
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const opened = data?.find((request) => request.id === openId)
  const others = opened?.email
    ? data!.filter((r) => r.id !== opened.id && r.email.toLowerCase() === opened.email.toLowerCase())
    : []
  const showsRequests = activeSection === 'overview' || activeSection === 'requests'

  return (
    <div className="min-h-screen bg-[#F7F5F1] font-body text-ink lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <AdminNav activeSection={activeSection} newRequests={data?.filter((r) => r.status === 'new').length ?? 0} onSectionChange={goTo} />

      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
        {showsRequests && error && (
          <p role="alert" className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
            <button type="button" onClick={refresh} className="font-semibold underline">Réessayer</button>
          </p>
        )}
        {showsRequests && !data && !error && <p className="py-16 text-center text-stone-600">Chargement…</p>}
        {activeSection === 'overview' && data && <OverviewAdmin requests={data} onOpen={setOpenId} onSeeAll={() => goTo('requests')} />}
        {activeSection === 'requests' && data && <RequestsAdmin requests={data} onOpen={setOpenId} />}
        {activeSection === 'offres' && <OffresAdmin />}
        {activeSection === 'settings' && <SettingsAdmin />}
      </main>

      <RequestPanel request={opened} others={others} onOpen={setOpenId} onClose={() => setOpenId(null)} update={update} remove={remove} />
    </div>
  )
}
