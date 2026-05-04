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
                    <td style="background:#fef2f2;padding:20px 40px;border-bottom:1px solid #fecaca;">
                        <table width="100%" cellpadding="0" cellspacing="0"><tr>
                            <td style="width:44px;">
                                <div style="width:44px;height:44px;background:#dc2626;border-radius:50%;text-align:center;line-height:44px;color:#fff;font-size:20px;">&#10007;</div>
                            </td>
                            <td style="padding-left:16px;">
                                <p style="margin:0;font-size:17px;font-weight:700;color:#dc2626;">Betaling niet gelukt</p>
                                <p style="margin:2px 0 0;font-size:13px;color:#ef4444;">Er is niets afgeschreven</p>
                            </td>
                        </tr></table>
                    </td>
                </tr>
                <tr>
                    <td style="padding:32px 40px;">
                        <p style="margin:0 0 16px;font-size:15px;color:#6b7280;line-height:1.6;">
                            Helaas is de betaling voor bestelling <strong style="color:#1A0533;">{{ $order->order_id }}</strong> niet gelukt. Dit kan gebeuren als de betaling is geannuleerd, verlopen of afgewezen.
                        </p>
                        <p style="margin:0 0 24px;font-size:15px;color:#6b7280;line-height:1.6;">
                            Geen zorgen — er is niets afgeschreven. Je kunt het opnieuw proberen via de knop hieronder.
                        </p>
                        <table width="100%" cellpadding="0" cellspacing="0">
                            <tr><td style="text-align:center;">
                                <a href="https://thearticase.nl/webshop/ontwerp" style="display:inline-block;background:linear-gradient(135deg,#6B21A8,#A855F7);color:#ffffff;padding:14px 32px;border-radius:10px;text-decoration:none;font-size:15px;font-weight:700;">
                                    Opnieuw bestellen
                                </a>
                            </td></tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td style="padding:0 40px 32px;">
                        <table width="100%" style="background:#faf5ff;border-radius:12px;"><tr><td style="padding:20px;">
                            <p style="margin:0 0 8px;font-size:14px;font-weight:700;color:#1A0533;">Hulp nodig?</p>
                            <p style="margin:0;font-size:13px;color:#6b7280;line-height:1.6;">WhatsApp ons op <strong style="color:#1A0533;">06 5885 6578</strong> of reply op deze email.</p>
                        </td></tr></table>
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
