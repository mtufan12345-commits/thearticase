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
                    <td style="background:#f0fdf4;padding:20px 40px;border-bottom:1px solid #dcfce7;">
                        <table width="100%"><tr>
                            <td style="width:44px;">
                                <div style="width:44px;height:44px;background:#16a34a;border-radius:50%;text-align:center;line-height:44px;font-size:22px;">&#10003;</div>
                            </td>
                            <td style="padding-left:16px;">
                                <p style="margin:0;font-size:17px;font-weight:700;color:#15803d;">Offerte-aanvraag ontvangen!</p>
                                <p style="margin:2px 0 0;font-size:13px;color:#16a34a;">We reageren binnen 24 uur</p>
                            </td>
                        </tr></table>
                    </td>
                </tr>
                <tr>
                    <td style="padding:32px 40px;">
                        <p style="margin:0 0 8px;font-size:16px;color:#1A0533;">Hoi {{ $offerte->naam }},</p>
                        <p style="margin:0 0 24px;font-size:15px;color:#6b7280;line-height:1.6;">
                            Bedankt voor je interesse in TheArtiCase! We hebben je aanvraag ontvangen en sturen je binnen <strong style="color:#1A0533;">24 uur</strong> een offerte op maat.
                        </p>

                        <table width="100%" style="border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
                            <tr>
                                <td colspan="2" style="background:#1A0533;padding:14px 20px;">
                                    <span style="color:rgba(255,255,255,0.8);font-size:13px;font-weight:600;">Jouw aanvraag</span>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:14px 20px;font-size:13px;color:#9ca3af;width:120px;">Evenement</td>
                                <td style="padding:14px 20px;font-size:15px;color:#111827;font-weight:600;">{{ ucfirst($offerte->event_type) }}</td>
                            </tr>
                            @if($offerte->datum)
                            <tr>
                                <td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Datum</td>
                                <td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $offerte->datum->format('d-m-Y') }}</td>
                            </tr>
                            @endif
                            @if($offerte->aantal_gasten)
                            <tr>
                                <td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Aantal gasten</td>
                                <td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $offerte->aantal_gasten }}</td>
                            </tr>
                            @endif
                            @if($offerte->machine)
                            <tr>
                                <td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Machine</td>
                                <td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $offerte->machine }}</td>
                            </tr>
                            @endif
                        </table>

                        <p style="margin:24px 0 0;font-size:14px;color:#6b7280;line-height:1.6;">
                            In de tussentijd kun je alvast kijken naar onze
                            <a href="https://thearticase.nl/machines/model-v" style="color:#6B21A8;font-weight:600;text-decoration:none;">machines</a>
                            en <a href="https://thearticase.nl/faq" style="color:#6B21A8;font-weight:600;text-decoration:none;">veelgestelde vragen</a>.
                        </p>
                    </td>
                </tr>
                <tr>
                    <td style="padding:0 40px 32px;">
                        <table width="100%" style="background:#faf5ff;border-radius:12px;"><tr><td style="padding:20px;">
                            <p style="margin:0 0 8px;font-size:14px;font-weight:700;color:#1A0533;">Sneller antwoord nodig?</p>
                            <p style="margin:0;font-size:13px;color:#6b7280;line-height:1.6;">Bel <strong style="color:#1A0533;">06 5885 6578</strong> of stuur een <a href="https://wa.me/31658856578" style="color:#6B21A8;font-weight:600;text-decoration:none;">WhatsApp bericht</a>.</p>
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
