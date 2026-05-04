<!DOCTYPE html>
<html lang="nl">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f0edf5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0edf5;padding:40px 16px;">
        <tr><td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(26,5,51,0.08);">
                <tr><td style="background:#dc2626;padding:20px 40px;text-align:center;">
                    <p style="margin:0;color:#fff;font-size:18px;font-weight:700;">&#9888; Mislukte betaling</p>
                </td></tr>
                <tr><td style="padding:32px 40px;">
                    <table width="100%" style="border:1px solid #fecaca;border-radius:12px;overflow:hidden;">
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;width:130px;">Bestelnummer</td><td style="padding:12px 20px;font-size:15px;color:#dc2626;font-weight:700;">{{ $order->order_id }}</td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Bedrag</td><td style="padding:12px 20px;font-size:16px;color:#dc2626;font-weight:700;border-top:1px solid #f3f4f6;">&euro;{{ number_format($order->amount, 2, ',', '.') }}</td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Type</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $order->case_type }} @if($order->three_d_print) + 3D @endif</td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Klant</td><td style="padding:12px 20px;font-size:14px;color:#111827;border-top:1px solid #f3f4f6;">{{ $order->customer_name ?? '—' }}</td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Email</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $order->customer_email ?? '—' }}</td></tr>
                    </table>
                    <p style="margin:20px 0 0;font-size:13px;color:#9ca3af;">De klant heeft een email ontvangen met een link om opnieuw te bestellen.</p>
                </td></tr>
            </table>
        </td></tr>
    </table>
</body>
</html>
