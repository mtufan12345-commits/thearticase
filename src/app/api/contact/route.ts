import { NextRequest, NextResponse } from 'next/server'
import { sendContactEmail } from '@/lib/email'
import { logNotification } from '@/lib/log'
import { sendTelegramNotification } from '@/lib/telegram'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { naam, email, onderwerp, bericht } = data

    if (!naam || !email || !onderwerp || !bericht) {
      return NextResponse.json({ error: 'Vul alle verplichte velden in' }, { status: 400 })
    }

    try {
      await sendContactEmail({ naam, email, telefoon: data.telefoon, onderwerp, bericht })
    await sendTelegramNotification(
      `📩 <b>Nieuw Contactbericht</b>

Naam: ${naam}
Email: ${email}
Telefoon: ${data.telefoon || '-'}
Onderwerp: ${onderwerp}
Bericht: ${bericht}`
    )
    } catch {
      logNotification('CONTACT', { naam, email, telefoon: data.telefoon, onderwerp, bericht })
    }

    return NextResponse.json({ success: true, message: 'Bericht ontvangen' })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
