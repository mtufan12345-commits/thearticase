<!DOCTYPE html>
<html lang="nl">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f0edf5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0edf5;padding:40px 16px;">
        <tr><td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(26,5,51,0.08);">
                <tr><td style="background:#6B21A8;padding:20px 40px;text-align:center;">
                    <p style="margin:0;color:#fff;font-size:18px;font-weight:700;">&#9993; Nieuw contactbericht</p>
                </td></tr>
                <tr><td style="padding:32px 40px;">
                    <table width="100%" style="border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;width:110px;">Naam</td><td style="padding:12px 20px;font-size:15px;color:#111827;font-weight:600;">{{ $contact->naam }}</td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Email</td><td style="padding:12px 20px;font-size:14px;border-top:1px solid #f3f4f6;"><a href="mailto:{{ $contact->email }}" style="color:#6B21A8;">{{ $contact->email }}</a></td></tr>
                        @if($contact->telefoon)<tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Telefoon</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $contact->telefoon }}</td></tr>@endif
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Onderwerp</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;font-weight:600;">{{ $contact->onderwerp }}</td></tr>
                    </table>
                    <table width="100%" style="margin-top:16px;background:#f9fafb;border-radius:12px;border:1px solid #e5e7eb;"><tr><td style="padding:20px;">
                        <p style="margin:0 0 8px;font-size:12px;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;">Bericht</p>
                        <p style="margin:0;font-size:14px;color:#374151;white-space:pre-wrap;line-height:1.6;">{{ $contact->bericht }}</p>
                    </td></tr></table>
                    <table width="100%" style="margin-top:20px;"><tr><td style="text-align:center;">
                        <a href="https://thearticase.nl/admin/contacts/{{ $contact->id }}/edit" style="display:inline-block;background:linear-gradient(135deg,#6B21A8,#A855F7);color:#fff;padding:12px 28px;border-radius:10px;text-decoration:none;font-size:14px;font-weight:700;">Bekijk in admin panel</a>
                    </td></tr></table>
                </td></tr>
            </table>
        </td></tr>
    </table>
</body>
</html>
