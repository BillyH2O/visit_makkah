/**
 * Corrige les fautes dans les titres des offres, enregistrés dans la base.
 * node --env-file=.env.local scripts/corriger-titres.mjs
 *
 * Le champ « name » de l'hôtel n'est pas touché : le paiement compte en véhicules
 * tout service dont le nom contient « hôtel » avec l'accent.
 */
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const fix = (text) => text?.replace(/\bstandart\b/g, 'standard').replace(/\bMedine\b/g, 'Médine')

try {
  const products = await prisma.product.findMany({ select: { id: true, name: true, detailTitle: true } })
  let changed = 0
  for (const { id, name, detailTitle } of products) {
    const next = { name: fix(name), detailTitle: fix(detailTitle)?.replace("d'hotel", "d'hôtel") ?? null }
    if (next.name === name && next.detailTitle === detailTitle) continue
    await prisma.product.update({ where: { id }, data: next })
    console.log(`${detailTitle || name}  ->  ${next.detailTitle || next.name}`)
    changed++
  }
  console.log(changed ? `${changed} titre(s) corrigé(s). Visible sur le site dans 5 minutes maximum.` : 'Rien à corriger.')
} finally {
  await prisma.$disconnect()
}
