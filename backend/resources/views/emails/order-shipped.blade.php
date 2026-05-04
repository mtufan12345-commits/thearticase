<!DOCTYPE html>
<html lang="nl">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f0edf5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0edf5;padding:40px 16px;">
        <tr><td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(26,5,51,0.08);">
                <tr>
                    <td style="background:linear-gradient(135deg,#1A0533 0%,#6B21A8 50%,#A855F7 100%);padding:36px 40px;text-align:center;">
                        <h1 style="margin:0 0 4px;color:#ffffff;font-size:28px;font-weight:800;letter-spacing:-0.5px;">TheArtiCase</h1>
                        <p style="margin:0;color:rgba(255,255,255,0.7);font-size:12px;letter-spacing:2px;text-transform:uppercase;">Custom Telefoonhoesjes</p>
                    </td>
                </tr>
                <tr>
                    <td style="background:#eff6ff;padding:20px 40px;border-bottom:1px solid #dbeafe;">
                        <table width="100%" cellpadding="0" cellspacing="0">
                            <tr>
                                <td style="width:44px;">
                                    <div style="width:44px;height:44px;background:#2563eb;border-radius:50%;text-align:center;line-height:44px;font-size:20px;">&#128230;</div>
                                </td>
                                <td style="padding-left:16px;">
                                    <p style="margin:0;font-size:17px;font-weight:700;color:#1d4ed8;">Je hoesje is onderweg!</p>
                                    <p style="margin:2px 0 0;font-size:13px;color:#3b82f6;">Bestelling {{ $order->order_id }}</p>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td style="padding:32px 40px;">
                        <p style="margin:0 0 8px;font-size:16px;color:#1A0533;">Hoi{{ $order->customer_name ? ' ' . explode(' ', $order->customer_name)[0] : '' }},</p>
                        <p style="margin:0 0 24px;font-size:15px;color:#6b7280;line-height:1.6;">
                            Goed nieuws! Je custom hoesje is verzonden en wordt binnen <strong style="color:#1A0533;">1-3 werkdagen</strong> bezorgd.
                        </p>

                        <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
                            <tr>
                                <td colspan="2" style="background:#1A0533;padding:14px 20px;">
                                    <table width="100%"><tr>
                                        <td><span style="color:rgba(255,255,255,0.6);font-size:12px;text-transform:uppercase;letter-spacing:1px;">Bestelnummer</span></td>
                                        <td style="text-align:right;"><span style="color:#fff;font-size:15px;font-weight:700;">{{ $order->order_id }}</span></td>
                                    </tr></table>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:14px 20px;font-size:13px;color:#9ca3af;width:120px;">Product</td>
                                <td style="padding:14px 20px;font-size:14px;color:#111827;font-weight:600;">
                                    @if($order->case_type === 'premium') Magnetisch Hoesje @else Softcase Hoesje @endif
                                    @if($order->three_d_print) + 3D Print @endif
                                </td>
                            </tr>
                            @if($order->phone_model)
                            <tr>
                                <td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Telefoon</td>
                                <td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $order->phone_model }}</td>
                            </tr>
                            @endif
                            <tr>
                                <td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;">Verzendadres</td>
                                <td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $order->shipping_address ?? '—' }}</td>
                            </tr>
                        </table>

                        @if($trackTrace)
                        <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px;">
                            <tr>
                                <td style="text-align:center;">
                                    <a href="{{ $trackTrace }}" style="display:inline-block;background:linear-gradient(135deg,#6B21A8,#A855F7);color:#ffffff;padding:14px 32px;border-radius:10px;text-decoration:none;font-size:15px;font-weight:700;">
                                        &#128230; Volg je pakket
                                    </a>
                                </td>
                            </tr>
                        </table>
                        @endif
                    </td>
                </tr>
                <tr>
                    <td style="padding:0 40px 32px;">
                        <table width="100%" cellpadding="0" cellspacing="0" style="background:#faf5ff;border-radius:12px;">
                            <tr><td style="padding:20px;">
                                <p style="margin:0 0 8px;font-size:14px;font-weight:700;color:#1A0533;">Vragen over je verzending?</p>
                                <p style="margin:0;font-size:13px;color:#6b7280;line-height:1.6;">WhatsApp ons op <strong style="color:#1A0533;">06 5885 6578</strong> of reply op deze email.</p>
                            </td></tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td style="background:#1A0533;padding:32px 40px;text-align:center;">
                        <p style="margin:0 0 4px;color:#ffffff;font-size:16px;font-weight:700;">TheArtiCase</p>
                        <p style="margin:0 0 16px;color:rgba(255,255,255,0.5);font-size:12px;">Custom telefoonhoesjes — Made in Holland</p>
                        <table cellpadding="0" cellspacing="0" style="margin:0 auto;"><tr>
                            <td style="padding:0 8px;"><a href="https://thearticase.nl" style="color:#A855F7;font-size:12px;text-decoration:none;">Website</a></td>
                            <td style="color:rgba(255,255,255,0.3);font-size:12px;">|</td>
                            <td style="padding:0 8px;"><a href="https://wa.me/31658856578" style="color:#A855F7;font-size:12px;text-decoration:none;">WhatsApp</a></td>
                            <td style="color:rgba(255,255,255,0.3);font-size:12px;">|</td>
                            <td style="padding:0 8px;"><a href="https://instagram.com/thearticase" style="color:#A855F7;font-size:12px;text-decoration:none;">Instagram</a></td>
                        </tr></table>
                        <p style="margin:16px 0 0;color:rgba(255,255,255,0.3);font-size:11px;">Hoogeveenlaan 6, 2545 TR Den Haag | KVK 99443619<br>info@thearticase.nl | 06 5885 6578</p>
                    </td>
                </tr>
            </table>
        </td></tr>
    </table>
</body>
</html>
