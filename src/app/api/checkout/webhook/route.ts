import { NextRequest, NextResponse } from 'next/server'
import { logNotification } from '@/lib/log'
import { sendTelegramNotification } from '@/lib/telegram'
import { sendOrderEmail } from '@/lib/email'

const MOLLIE_API_KEY = process.env.MOLLIE_API_KEY
const LARAVEL_INTERNAL_URL =
  process.env.LARAVEL_INTERNAL_URL || 'https://thearticase.nl'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const paymentId = formData.get('id') as string

    if (!paymentId || !MOLLIE_API_KEY) {
      return NextResponse.json({ error: 'Invalid' }, { status: 400 })
    }

    const res = await fetch(`https://api.mollie.com/v2/payments/${paymentId}`, {
      headers: { 'Authorization': `Bearer ${MOLLIE_API_KEY}` },
    })

    if (!res.ok) {
      return NextResponse.json({ error: 'Mollie error' }, { status: 500 })
    }

    const payment = await res.json()
    const meta = payment.metadata || {}
    const orderId = meta.orderId || meta.order_id || paymentId

    logNotification('PAYMENT', {
      orderId,
      status: payment.status,
      amount: payment.amount.value,
      currency: payment.amount.currency,
      caseType: meta.caseType,
      threeDPrint: meta.threeDPrint,
      paymentId,
    })

    // Forward to Laravel webhook so the Order row in the admin DB
    // gets created/updated. Laravel's CheckoutController expects
    // form-data with key 'id' (Mollie's standard) and reads
    // metadata.order_id — we rewrite the metadata key on Mollie's side
    // by using snake_case in /api/checkout going forward, but for
    // existing checkouts we tolerate either casing.
    try {
      const laravelRes = await fetch(
        `${LARAVEL_INTERNAL_URL}/api/webhook/mollie`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: `id=${encodeURIComponent(paymentId)}`,
        }
      )
      if (!laravelRes.ok) {
        logNotification('LARAVEL_WEBHOOK_FAILED', {
          orderId,
          status: laravelRes.status,
        })
      }
    } catch (e) {
      logNotification('LARAVEL_WEBHOOK_ERROR', {
        orderId,
        error: e instanceof Error ? e.message : String(e),
      })
    }

    if (payment.status === 'paid') {
      const amount = `${payment.amount.currency} ${payment.amount.value}`

      try {
        await sendTelegramNotification(
          `💰 <b>Nieuwe Bestelling Betaald</b>\n\n` +
            `Order: <code>${orderId}</code>\n` +
            `Bedrag: <b>${amount}</b>\n` +
            `Hoesje: ${meta.caseType || '-'}\n` +
            `3D Print: ${meta.threeDPrint ? 'Ja' : 'Nee'}\n` +
            `Telefoon: ${meta.phoneModel || '-'}\n` +
            `Klant: ${meta.customerEmail || payment.customerId || '-'}\n` +
            `Mollie payment: <code>${paymentId}</code>\n\n` +
            `Admin: https://thearticase.nl/admin/orders`
        )
      } catch (e) {
        logNotification('TELEGRAM_FAILED', {
          orderId,
          error: e instanceof Error ? e.message : String(e),
        })
      }

      try {
        await sendOrderEmail(
          {
            paymentId,
            status: payment.status,
            amount: payment.amount,
            ...meta,
          },
          orderId
        )
      } catch (e) {
        logNotification('ORDER_EMAIL_FAILED', {
          orderId,
          error: e instanceof Error ? e.message : String(e),
        })
      }
    }

    return NextResponse.json({ received: true })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
