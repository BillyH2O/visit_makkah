"use client"

import Link from 'next/link'
import { ExternalLink, LayoutDashboard, LogOut, Package, Settings, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

export const ADMIN_SECTIONS = [
  { id: 'overview', label: 'Accueil', icon: LayoutDashboard },
  { id: 'requests', label: 'Clients', icon: Users },
  { id: 'offres', label: 'Offres', icon: Package },
  { id: 'settings', label: 'Paramètres', icon: Settings },
] as const

export type AdminSection = (typeof ADMIN_SECTIONS)[number]['id']

type Props = {
  activeSection: AdminSection
  newRequests: number
  onSectionChange: (section: AdminSection) => void
}

const footLink = 'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white'

export default function AdminNav({ activeSection, newRequests, onSectionChange }: Props) {
  const logout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' })
    window.location.assign('/admin/login')
  }

  return (
    <aside className="sticky top-0 z-30 bg-ink text-white lg:flex lg:h-screen lg:flex-col lg:px-4 lg:py-6">
      <div className="flex items-center justify-between px-4 pt-3 lg:px-3 lg:pt-0">
        <span className="font-display text-lg font-bold">
          Visit <span className="text-primary">Makkah</span>
        </span>
        <span className="flex gap-1 lg:hidden">
          <Link href="/" aria-label="Voir le site" className="rounded-lg p-2.5 text-white/70"><ExternalLink className="h-5 w-5" /></Link>
          <button type="button" onClick={logout} aria-label="Se déconnecter" className="rounded-lg p-2.5 text-white/70"><LogOut className="h-5 w-5" /></button>
        </span>
      </div>

      <nav aria-label="Administration" className="flex gap-1 overflow-x-auto [scrollbar-width:none] px-3 pb-3 pt-1 lg:mt-8 lg:flex-1 lg:flex-col lg:overflow-visible lg:p-0">
        {ADMIN_SECTIONS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-current={activeSection === id ? 'page' : undefined}
            onClick={() => onSectionChange(id)}
            className={cn(
              'flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors lg:gap-3',
              activeSection === id ? 'bg-primary text-ink' : 'text-white/75 hover:bg-white/10 hover:text-white'
            )}
          >
            <Icon className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden />
            {label}
            {id === 'requests' && newRequests > 0 && (
              <span className={cn('rounded-full px-2 py-0.5 text-xs font-bold lg:ml-auto', activeSection === id ? 'bg-ink text-white' : 'bg-primary text-ink')}>
                {newRequests}<span className="sr-only"> nouvelles demandes</span>
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="hidden space-y-1 border-t border-white/10 pt-4 lg:block">
        <Link href="/" className={footLink}><ExternalLink className="h-5 w-5" aria-hidden /> Voir le site</Link>
        <button type="button" onClick={logout} className={cn(footLink, 'w-full')}><LogOut className="h-5 w-5" aria-hidden /> Se déconnecter</button>
      </div>
    </aside>
  )
}
