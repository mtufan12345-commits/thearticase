import { NextRequest, NextResponse } from 'next/server'
import { sendOfferteEmail } from '@/lib/email'
import { logNotification } from '@/lib/log'
import { sendTelegramNotification } from '@/lib/telegram'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { naam, email, telefoon, eventType, bericht } = data

    if (!naam || !email || !telefoon || !eventType || !bericht) {
      return NextResponse.json({ error: 'Vul alle verplichte velden in' }, { status: 400 })
    }

    try {
      await sendOfferteEmail(data)
    await sendTelegramNotification(
      `📋 <b>Nieuwe Offerte</b>

Naam: ${naam}
Email: ${email}
Telefoon: ${telefoon}
Type: ${eventType}
Bedrijf: ${data.bedrijf || '-'}
Datum: ${data.datum || '-'}
Gasten: ${data.aantalGasten || '-'}
Bericht: ${bericht}`
    )
    } catch {
      logNotification('OFFERTE', { naam, email, telefoon, eventType, bericht, bedrijf: data.bedrijf, datum: data.datum, aantalGasten: data.aantalGasten, machine: data.machine })
    }

    return NextResponse.json({ success: true, message: 'Offerte ontvangen' })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
