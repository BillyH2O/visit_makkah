import { getDepositSettings } from '@/server/services/settings'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    return Response.json(await getDepositSettings())
  } catch {
    return Response.json({ depositEnabled: true, depositPercent: 20 })
  }
}
