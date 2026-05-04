import { NextRequest, NextResponse } from 'next/server'
import { logNotification } from '@/lib/log'

const MOLLIE_API_KEY = process.env.MOLLIE_API_KEY
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://thearticase.nl'

export async function POST(request: NextRequest) {
  try {
    const { caseType, threeDPrint, designType, amount } = await request.json()

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: 'Ongeldig bedrag' }, { status: 400 })
    }

    const orderId = `TAC-${Date.now()}`

    if (!MOLLIE_API_KEY) {
      logNotification('CHECKOUT_FALLBACK', { orderId, caseType, threeDPrint, designType, amount })
      return NextResponse.json({ checkoutUrl: null, orderId, fallback: true })
    }

    const description = [
      caseType === 'premium' ? 'Magnetisch Hoesje' : 'Softcase Hoesje',
      threeDPrint ? '+ 3D Print' : '',
    ].filter(Boolean).join(' ')

    const res = await fetch('https://api.mollie.com/v2/payments', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${MOLLIE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: { currency: 'EUR', value: amount.toFixed(2) },
        description: `${description} — ${orderId}`,
        redirectUrl: `${BASE_URL}/webshop/bedankt?order=${orderId}`,
        webhookUrl: `${BASE_URL}/api/checkout/webhook`,
        metadata: { orderId, caseType, threeDPrint, designType },
      }),
    })

    if (!res.ok) {
      logNotification('MOLLIE_ERROR', { orderId, error: await res.text() })
      return NextResponse.json({ checkoutUrl: null, orderId, fallback: true })
    }

    const payment = await res.json()
    return NextResponse.json({
      checkoutUrl: payment._links.checkout.href,
      orderId,
      paymentId: payment.id,
    })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
