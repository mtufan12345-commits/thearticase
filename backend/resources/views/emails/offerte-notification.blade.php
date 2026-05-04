<!DOCTYPE html>
<html lang="nl">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f0edf5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0edf5;padding:40px 16px;">
        <tr><td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(26,5,51,0.08);">
                <tr><td style="background:#2563eb;padding:20px 40px;text-align:center;">
                    <p style="margin:0;color:#fff;font-size:18px;font-weight:700;">&#128196; Nieuwe offerte-aanvraag</p>
                </td></tr>
                <tr><td style="padding:32px 40px;">
                    <table width="100%" style="border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;width:120px;">Naam</td><td style="padding:12px 20px;font-size:15px;color:#111827;font-weight:600;">{{ $offerte->naam }}</td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Email</td><td style="padding:12px 20px;font-size:14px;border-top:1px solid #f3f4f6;"><a href="mailto:{{ $offerte->email }}" style="color:#6B21A8;">{{ $offerte->email }}</a></td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Telefoon</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $offerte->telefoon }}</td></tr>
                        @if($offerte->bedrijf)<tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Bedrijf</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;font-weight:600;">{{ $offerte->bedrijf }}</td></tr>@endif
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Evenement</td><td style="padding:12px 20px;font-size:15px;color:#2563eb;border-top:1px solid #f3f4f6;font-weight:700;">{{ ucfirst($offerte->event_type) }}</td></tr>
                        @if($offerte->datum)<tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Datum</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $offerte->datum->format('d-m-Y') }}</td></tr>@endif
                        @if($offerte->aantal_gasten)<tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Gasten</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $offerte->aantal_gasten }}</td></tr>@endif
                        @if($offerte->machine)<tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Machine</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $offerte->machine }}</td></tr>@endif
                    </table>
                    <table width="100%" style="margin-top:16px;background:#f9fafb;border-radius:12px;border:1px solid #e5e7eb;"><tr><td style="padding:20px;">
                        <p style="margin:0 0 8px;font-size:12px;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;">Bericht</p>
                        <p style="margin:0;font-size:14px;color:#374151;white-space:pre-wrap;line-height:1.6;">{{ $offerte->bericht }}</p>
                    </td></tr></table>
                    <table width="100%" style="margin-top:20px;"><tr><td style="text-align:center;">
                        <a href="https://thearticase.nl/admin/offerte-aanvraags/{{ $offerte->id }}/edit" style="display:inline-block;background:linear-gradient(135deg,#6B21A8,#A855F7);color:#fff;padding:12px 28px;border-radius:10px;text-decoration:none;font-size:14px;font-weight:700;">Bekijk in admin panel</a>
                    </td></tr></table>
                </td></tr>
            </table>
        </td></tr>
    </table>
</body>
</html>
