import { prisma } from '@/lib/prisma'

export type DepositSettings = { depositEnabled: boolean; depositPercent: number }

export async function getDepositSettings(): Promise<DepositSettings> {
  const settings = await prisma.siteSetting.findMany({ where: { key: { in: ['depositEnabled', 'depositPercent'] } } })
  const values = new Map(settings.map(({ key, value }) => [key, value]))
  const percent = Number.parseFloat(values.get('depositPercent') ?? '')
  return {
    depositEnabled: (values.get('depositEnabled') ?? 'true') === 'true',
    depositPercent: Number.isFinite(percent) ? Math.min(100, Math.max(1, Math.round(percent))) : 20,
  }
}
