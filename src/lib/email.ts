import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp-relay.brevo.com',
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

const FROM = process.env.SMTP_FROM || 'TheArtiCase Forms <noreply@thearticase.nl>'
const TO = process.env.SMTP_TO || 'info@thearticase.nl'

/** Strip newlines/HTML, clamp length — safe for Subject header */
function safeSubject(s: string, max = 90): string {
  return (
    s
      .replace(/[\r\n\t]+/g, ' ')
      .replace(/[<>]/g, '')
      .slice(0, max)
      .trim() || 'TheArtiCase form submission'
  )
}

/** HTML-escape so user input can't break or inject markup */
function escapeHtml(s: string): string {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** Email-friendly HTML wrapper with DOCTYPE, head, branded header */
function emailShell(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:#f6f6f6;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1a1a1a">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f6f6f6">
  <tr><td align="center" style="padding:32px 16px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#ffffff;border-radius:12px;border:1px solid #eaeaea;overflow:hidden">
      <tr><td style="padding:24px 32px;background:#a855f7;color:#ffffff">
        <strong style="font-size:18px">TheArtiCase</strong>
        <div style="font-size:12px;margin-top:4px;color:#f3e8ff">Custom Telefoonhoesjes — thearticase.nl</div>
      </td></tr>
      <tr><td style="padding:28px 32px;color:#1a1a1a;font-size:14px;line-height:1.55">${bodyHtml}</td></tr>
      <tr><td style="padding:20px 32px;background:#ffffff;border-top:1px solid #eaeaea;color:#1a1a1a;font-size:13px;line-height:1.55">
        <strong style="color:#1a1a1a">Volgende stappen</strong><br>
        Reageer binnen 24 uur op deze aanvraag voor de beste klantervaring. U kunt direct op deze mail beantwoorden — uw reply gaat naar het emailadres van de afzender hierboven, niet naar het systeem.
      </td></tr>
      <tr><td style="padding:18px 32px;background:#fafafa;border-top:1px solid #eaeaea;color:#333333;font-size:12px;line-height:1.55;text-align:center">
        Deze notificatie werd automatisch verzonden door het formulier-systeem op thearticase.nl en bevat geen marketing of nieuwsbrief content. U ontvangt deze mail omdat dit het ingestelde notificatie-adres is voor binnenkomende formulier-inzendingen.<br><br>
        <strong>TheArtiCase</strong> · Hoogeveenlaan 6, 2545 TR Den Haag · KVK 99443619 · <a href="https://thearticase.nl" style="color:#a855f7;text-decoration:none">thearticase.nl</a>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`
}

/** Render plain-text alternative for multipart/alternative */
function buildTextVersion(
  title: string,
  fields: Array<[string, string]>,
  message: string
): string {
  return [
    title,
    '='.repeat(Math.min(60, title.length)),
    '',
    ...fields.map(([k, v]) => `${k}: ${v}`),
    '',
    'Bericht:',
    '-'.repeat(40),
    message,
    '',
    '--',
    'Verzonden via thearticase.nl contactformulier',
  ].join('\n')
}

/** Render the gray-boxed key/value table for HTML emails */
function fieldsTableHtml(fields: Array<[string, string]>): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;font-size:14px">${fields
    .map(
      ([k, v]) => `
    <tr>
      <td style="padding:10px 12px;background:#fafafa;border:1px solid #eaeaea;font-weight:600;width:130px;vertical-align:top">${escapeHtml(k)}</td>
      <td style="padding:10px 12px;border:1px solid #eaeaea;vertical-align:top">${
        k.toLowerCase() === 'email'
          ? `<a href="mailto:${escapeHtml(v)}" style="color:#a855f7;text-decoration:none">${escapeHtml(v)}</a>`
          : escapeHtml(v)
      }</td>
    </tr>`
    )
    .join('')}</table>`
}

const COMMON_HEADERS = {
  'X-Auto-Response-Suppress': 'OOF, AutoReply',
  'X-Mailer': 'thearticase.nl',
} as const

export async function sendContactEmail(data: {
  naam: string
  email: string
  telefoon?: string
  onderwerp: string
  bericht: string
}) {
  const fields: Array<[string, string]> = [
    ['Naam', data.naam],
    ['Email', data.email],
    ['Telefoon', data.telefoon || '-'],
    ['Onderwerp', data.onderwerp],
  ]

  const subject = safeSubject(`Contact: ${data.onderwerp} — ${data.naam}`)

  const bodyHtml = `
    <h2 style="margin:0 0 8px;font-size:20px;font-weight:600;color:#1a1a1a">Nieuw contactbericht</h2>
    <p style="margin:0 0 20px;color:#666;font-size:14px">Via het contactformulier op thearticase.nl</p>
    ${fieldsTableHtml(fields)}
    <h3 style="margin:24px 0 8px;font-size:15px;font-weight:600">Bericht</h3>
    <div style="padding:14px 16px;background:#fafafa;border:1px solid #eaeaea;border-radius:6px;font-size:14px;line-height:1.55;white-space:pre-wrap">${escapeHtml(data.bericht)}</div>
  `

  await transporter.sendMail({
    from: FROM,
    to: TO,
    replyTo: `${data.naam} <${data.email}>`,
    subject,
    text: buildTextVersion('Nieuw contactbericht via thearticase.nl', fields, data.bericht),
    html: emailShell('Nieuw contactbericht', bodyHtml),
    headers: COMMON_HEADERS,
  })
}

export async function sendOfferteEmail(data: {
  naam: string
  email: string
  telefoon: string
  bedrijf?: string
  eventType: string
  datum?: string
  aantalGasten?: string
  machine?: string
  bericht: string
}) {
  const fields: Array<[string, string]> = [
    ['Naam', data.naam],
    ['Email', data.email],
    ['Telefoon', data.telefoon],
    ['Bedrijf', data.bedrijf || '-'],
    ['Type evenement', data.eventType],
    ['Datum', data.datum || '-'],
    ['Aantal gasten', data.aantalGasten || '-'],
    ['Machine voorkeur', data.machine || '-'],
  ]

  const subject = safeSubject(`Offerte: ${data.eventType} — ${data.naam}`)

  const bodyHtml = `
    <h2 style="margin:0 0 8px;font-size:20px;font-weight:600;color:#1a1a1a">Nieuwe offerte-aanvraag</h2>
    <p style="margin:0 0 20px;color:#666;font-size:14px">Via thearticase.nl/contact</p>
    ${fieldsTableHtml(fields)}
    <h3 style="margin:24px 0 8px;font-size:15px;font-weight:600">Bericht</h3>
    <div style="padding:14px 16px;background:#fafafa;border:1px solid #eaeaea;border-radius:6px;font-size:14px;line-height:1.55;white-space:pre-wrap">${escapeHtml(data.bericht)}</div>
  `

  await transporter.sendMail({
    from: FROM,
    to: TO,
    replyTo: `${data.naam} <${data.email}>`,
    subject,
    text: buildTextVersion('Nieuwe offerte-aanvraag via thearticase.nl', fields, data.bericht),
    html: emailShell('Nieuwe offerte-aanvraag', bodyHtml),
    headers: COMMON_HEADERS,
  })
}

export async function sendOrderEmail(data: Record<string, unknown>, orderId: string) {
  const subject = safeSubject(`Webshop bestelling: ${orderId}`)

  const text = [
    `Nieuwe webshop bestelling`,
    `Order ID: ${orderId}`,
    '',
    JSON.stringify(data, null, 2),
  ].join('\n')

  const bodyHtml = `
    <h2 style="margin:0 0 8px;font-size:20px;font-weight:600;color:#1a1a1a">Nieuwe bestelling</h2>
    <p style="margin:0 0 16px;color:#666;font-size:14px">Order ID: <strong style="color:#1a1a1a">${escapeHtml(orderId)}</strong></p>
    <pre style="margin:0;padding:16px;background:#fafafa;border:1px solid #eaeaea;border-radius:6px;font-size:12px;line-height:1.5;font-family:'SF Mono',Menlo,Consolas,monospace;white-space:pre-wrap;word-break:break-word">${escapeHtml(JSON.stringify(data, null, 2))}</pre>
  `

  await transporter.sendMail({
    from: FROM,
    to: TO,
    subject,
    text,
    html: emailShell('Nieuwe bestelling', bodyHtml),
    headers: COMMON_HEADERS,
  })
}
