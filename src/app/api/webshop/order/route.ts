import { NextRequest, NextResponse } from 'next/server'
import { sendOrderEmail } from '@/lib/email'
import { logNotification } from '@/lib/log'
import { sendTelegramNotification } from '@/lib/telegram'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const orderId = `TAC-${Date.now()}`

    try {
      await sendOrderEmail(data, orderId)
    await sendTelegramNotification(
      `🛒 <b>Nieuwe Bestelling</b>

Order: ${orderId}
Naam: ${data.naam || '-'}
Email: ${data.email || '-'}
Type: ${data.caseType || '-'}`
    )
    } catch {
      logNotification('ORDER', { orderId, ...data })
    }

    return NextResponse.json({ success: true, message: 'Bestelling ontvangen', orderId })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
