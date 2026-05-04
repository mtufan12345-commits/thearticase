<!DOCTYPE html>
<html lang="nl">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f0edf5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0edf5;padding:40px 16px;">
        <tr><td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(26,5,51,0.08);">
                <tr><td style="background:#16a34a;padding:20px 40px;text-align:center;">
                    <p style="margin:0;color:#fff;font-size:18px;font-weight:700;">&#128176; Nieuwe bestelling ontvangen!</p>
                </td></tr>
                <tr><td style="padding:32px 40px;">
                    <table width="100%" style="border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
                        <tr><td colspan="2" style="background:#1A0533;padding:14px 20px;">
                            <table width="100%"><tr>
                                <td><span style="color:rgba(255,255,255,0.6);font-size:12px;text-transform:uppercase;">Bestelnummer</span></td>
                                <td style="text-align:right;"><span style="color:#fff;font-size:15px;font-weight:700;">{{ $order->order_id }}</span></td>
                            </tr></table>
                        </td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;width:130px;">Bedrag</td><td style="padding:12px 20px;font-size:20px;color:#16a34a;font-weight:800;">&euro;{{ number_format($order->amount, 2, ',', '.') }}</td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Type</td><td style="padding:12px 20px;font-size:14px;color:#111827;border-top:1px solid #f3f4f6;font-weight:600;">{{ $order->case_type }} @if($order->three_d_print) + 3D Print @endif</td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Design</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $order->design_type }}</td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Klant</td><td style="padding:12px 20px;font-size:14px;color:#111827;border-top:1px solid #f3f4f6;font-weight:600;">{{ $order->customer_name ?? '—' }}</td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Email</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $order->customer_email ?? '—' }}</td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Telefoon</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $order->customer_phone ?? '—' }}</td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Model</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $order->phone_model ?? '—' }}</td></tr>
                        <tr><td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Adres</td><td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $order->shipping_address ?? '—' }}</td></tr>
                    </table>
                    <table width="100%" style="margin-top:20px;"><tr><td style="text-align:center;">
                        <a href="https://thearticase.nl/admin/orders/{{ $order->id }}/edit" style="display:inline-block;background:linear-gradient(135deg,#6B21A8,#A855F7);color:#fff;padding:12px 28px;border-radius:10px;text-decoration:none;font-size:14px;font-weight:700;">Bekijk in admin panel</a>
                    </td></tr></table>
                </td></tr>
            </table>
        </td></tr>
    </table>
</body>
</html>
