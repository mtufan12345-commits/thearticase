<!DOCTYPE html>
<html lang="nl">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f0edf5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0edf5;padding:40px 16px;">
        <tr><td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(26,5,51,0.08);">
                <tr>
                    <td style="background:linear-gradient(135deg,#1A0533 0%,#6B21A8 50%,#A855F7 100%);padding:36px 40px;text-align:center;">
                        <h1 style="margin:0 0 4px;color:#ffffff;font-size:28px;font-weight:800;">TheArtiCase</h1>
                        <p style="margin:0;color:rgba(255,255,255,0.7);font-size:12px;letter-spacing:2px;text-transform:uppercase;">Custom Telefoonhoesjes</p>
                    </td>
                </tr>
                <tr>
                    <td style="padding:32px 40px;">
                        <h2 style="margin:0 0 8px;font-size:20px;color:#1A0533;">Bedankt voor je bericht, {{ $contact->naam }}!</h2>
                        <p style="margin:0 0 24px;font-size:15px;color:#6b7280;line-height:1.6;">
                            We hebben je bericht ontvangen en reageren zo snel mogelijk, meestal binnen <strong style="color:#1A0533;">24 uur</strong>.
                        </p>

                        <table width="100%" style="background:#f9fafb;border-radius:12px;border:1px solid #e5e7eb;">
                            <tr><td style="padding:20px;">
                                <p style="margin:0 0 8px;font-size:12px;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;">Je bericht</p>
                                <p style="margin:0;font-size:14px;color:#374151;white-space:pre-wrap;line-height:1.6;">{{ $contact->bericht }}</p>
                            </td></tr>
                        </table>

                        <p style="margin:24px 0 0;font-size:14px;color:#6b7280;line-height:1.6;">
                            Dringende vraag? Bel <strong style="color:#1A0533;">06 5885 6578</strong> of stuur een
                            <a href="https://wa.me/31658856578" style="color:#6B21A8;font-weight:600;text-decoration:none;">WhatsApp bericht</a>.
                        </p>
                    </td>
                </tr>
                <tr>
                    <td style="background:#1A0533;padding:32px 40px;text-align:center;">
                        <p style="margin:0 0 4px;color:#ffffff;font-size:16px;font-weight:700;">TheArtiCase</p>
                        <p style="margin:0 0 16px;color:rgba(255,255,255,0.5);font-size:12px;">Custom telefoonhoesjes — Made in Holland</p>
                        <p style="margin:0;color:rgba(255,255,255,0.3);font-size:11px;">Hoogeveenlaan 6, 2545 TR Den Haag | KVK 99443619<br>info@thearticase.nl | 06 5885 6578</p>
                    </td>
                </tr>
            </table>
        </td></tr>
    </table>
</body>
</html>
