import type { Cell, Row } from 'write-excel-file/browser'
import { followUpLabel, type AdminRequest } from '@/lib/follow-up'
import { formatMoment, timeZone } from './format'

const PAYMENT = { none: 'Non payé en ligne', paid: 'Payé en ligne', refunded: 'Remboursé' }

// Excel ne connaît pas les fuseaux : on lui donne directement l'heure de Paris
const parisDate = (iso: string) => new Date(`${new Date(iso).toLocaleString('sv-SE', { timeZone }).replace(' ', 'T')}Z`)

const text = (value: string): Cell => (value ? { value, type: String, wrap: true, alignVertical: 'top' } : null)
const number = (value: number, format: string): Cell => ({ value, type: Number, format, alignVertical: 'top' })
const date = (iso: string, format: string): Cell => ({ value: parisDate(iso), type: Date, format, align: 'left', alignVertical: 'top' })

const COLUMNS: { header: string; width: number; cell: (request: AdminRequest) => Cell }[] = [
  { header: 'Reçu le', width: 17, cell: (r) => date(r.createdAt, 'dd/mm/yyyy hh:mm') },
  { header: 'Statut', width: 12, cell: (r) => text(followUpLabel(r.status)) },
  { header: 'Nom', width: 24, cell: (r) => text(r.name) },
  { header: 'Téléphone', width: 19, cell: (r) => text(r.phone) },
  { header: 'E-mail', width: 30, cell: (r) => text(r.email) },
  { header: 'Offre', width: 38, cell: (r) => text(r.product) },
  { header: 'Date souhaitée', width: 16, cell: (r) => (r.date ? date(r.date, 'dd/mm/yyyy') : null) },
  { header: 'Nombre', width: 10, cell: (r) => (r.people == null ? null : number(r.people, '0')) },
  { header: 'Unité', width: 13, cell: (r) => (r.people == null ? null : text(r.unit)) },
  { header: 'Au nom de', width: 24, cell: (r) => text(r.dedication) },
  { header: 'Montant', width: 13, cell: (r) => (r.amount > 0 ? number(r.amount / 100, '#,##0.00') : text('Sur devis')) },
  { header: 'Devise', width: 9, cell: (r) => text(r.currency.toUpperCase()) },
  { header: 'Paiement', width: 19, cell: (r) => text(PAYMENT[r.payment]) },
  { header: 'Origine', width: 18, cell: (r) => text(r.source === 'form' ? 'Formulaire' : 'Paiement en ligne') },
  { header: 'Notes', width: 50, cell: (r) => text(r.notes.map((note) => `${formatMoment(note.at)} : ${note.text}`).join('\n')) },
  { header: 'Référence', width: 24, cell: (r) => text(r.number) },
]

/** Télécharge les demandes en fichier Excel, créé dans le navigateur : rien n'est envoyé ailleurs */
export async function exportRequests(requests: AdminRequest[]) {
  const { default: writeExcelFile } = await import('write-excel-file/browser')
  const header: Row = COLUMNS.map((column) => ({
    value: column.header,
    type: String,
    fontWeight: 'bold',
    textColor: '#FFFFFF',
    backgroundColor: '#0B0B0B',
  }))
  const day = new Date().toLocaleDateString('sv-SE', { timeZone })
  await writeExcelFile([header, ...requests.map((request) => COLUMNS.map((column) => column.cell(request)))], {
    sheet: 'Clients',
    columns: COLUMNS.map(({ width }) => ({ width })),
    stickyRowsCount: 1,
  }).toFile(`clients-visit-makkah-${day}.xlsx`)
}
