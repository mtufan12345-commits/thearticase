<!DOCTYPE html>
<html lang="nl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background:#f0edf5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0edf5;padding:40px 16px;">
        <tr><td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(26,5,51,0.08);">

                <!-- Header with gradient -->
                <tr>
                    <td style="background:linear-gradient(135deg,#1A0533 0%,#6B21A8 50%,#A855F7 100%);padding:36px 40px;text-align:center;">
                        <table width="100%" cellpadding="0" cellspacing="0">
                            <tr>
                                <td style="text-align:center;">
                                    <h1 style="margin:0 0 4px;color:#ffffff;font-size:28px;font-weight:800;letter-spacing:-0.5px;">TheArtiCase</h1>
                                    <p style="margin:0;color:rgba(255,255,255,0.7);font-size:12px;letter-spacing:2px;text-transform:uppercase;">Custom Telefoonhoesjes</p>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>

                <!-- Success banner -->
                <tr>
                    <td style="background:#f0fdf4;padding:20px 40px;border-bottom:1px solid #dcfce7;">
                        <table width="100%" cellpadding="0" cellspacing="0">
                            <tr>
                                <td style="width:44px;">
                                    <div style="width:44px;height:44px;background:#16a34a;border-radius:50%;text-align:center;line-height:44px;font-size:22px;">&#10003;</div>
                                </td>
                                <td style="padding-left:16px;">
                                    <p style="margin:0;font-size:17px;font-weight:700;color:#15803d;">Bestelling bevestigd!</p>
                                    <p style="margin:2px 0 0;font-size:13px;color:#16a34a;">Je betaling is ontvangen</p>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>

                <!-- Greeting -->
                <tr>
                    <td style="padding:32px 40px 0;">
                        <p style="margin:0;font-size:16px;color:#1A0533;line-height:1.6;">
                            Hoi{{ $order->customer_name ? ' ' . explode(' ', $order->customer_name)[0] : '' }},
                        </p>
                        <p style="margin:8px 0 0;font-size:15px;color:#6b7280;line-height:1.6;">
                            Bedankt voor je bestelling! We gaan direct voor je aan de slag. Hieronder vind je alle details.
                        </p>
                    </td>
                </tr>

                <!-- Order card -->
                <tr>
                    <td style="padding:24px 40px;">
                        <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
                            <!-- Order number header -->
                            <tr>
                                <td colspan="2" style="background:#1A0533;padding:14px 20px;">
                                    <table width="100%" cellpadding="0" cellspacing="0">
                                        <tr>
                                            <td><span style="color:rgba(255,255,255,0.6);font-size:12px;text-transform:uppercase;letter-spacing:1px;">Bestelnummer</span></td>
                                            <td style="text-align:right;"><span style="color:#ffffff;font-size:15px;font-weight:700;">{{ $order->order_id }}</span></td>
                                        </tr>
                                    </table>
                                </td>
                            </tr>
                            <!-- Product -->
                            <tr>
                                <td style="padding:16px 20px;font-size:13px;color:#9ca3af;width:120px;vertical-align:top;">Product</td>
                                <td style="padding:16px 20px;font-size:15px;color:#111827;font-weight:600;">
                                    @if($order->case_type === 'premium') Magnetisch Hoesje
                                    @elseif($order->case_type === 'standard') Softcase Hoesje
                                    @else Hoesje
                                    @endif
                                    @if($order->three_d_print)<br><span style="font-weight:400;color:#6B21A8;font-size:13px;">+ 3D Print Effect</span>@endif
                                </td>
                            </tr>
                            <!-- Design -->
                            <tr>
                                <td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;vertical-align:top;">Design</td>
                                <td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $order->design_type }}</td>
                            </tr>
                            <!-- Phone model -->
                            @if($order->phone_model)
                            <tr>
                                <td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;vertical-align:top;">Telefoon</td>
                                <td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $order->phone_model }}</td>
                            </tr>
                            @endif
                            <!-- Shipping -->
                            @if($order->shipping_address)
                            <tr>
                                <td style="padding:12px 20px;font-size:13px;color:#9ca3af;border-top:1px solid #f3f4f6;vertical-align:top;">Verzendadres</td>
                                <td style="padding:12px 20px;font-size:14px;color:#374151;border-top:1px solid #f3f4f6;">{{ $order->shipping_address }}</td>
                            </tr>
                            @endif
                            <!-- Total -->
                            <tr>
                                <td colspan="2" style="background:linear-gradient(135deg,#faf5ff,#f3e8ff);padding:18px 20px;border-top:2px solid #e9d5ff;">
                                    <table width="100%" cellpadding="0" cellspacing="0">
                                        <tr>
                                            <td><span style="font-size:15px;font-weight:700;color:#1A0533;">Totaal betaald</span></td>
                                            <td style="text-align:right;"><span style="font-size:24px;font-weight:800;color:#6B21A8;">&euro;{{ number_format($order->amount, 2, ',', '.') }}</span></td>
                                        </tr>
                                        <tr>
                                            <td colspan="2"><span style="font-size:11px;color:#9ca3af;">Inclusief 21% BTW</span></td>
                                        </tr>
                                    </table>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>

                <!-- Timeline -->
                <tr>
                    <td style="padding:0 40px 32px;">
                        <p style="margin:0 0 16px;font-size:14px;font-weight:700;color:#1A0533;">Wat gebeurt er nu?</p>
                        <table width="100%" cellpadding="0" cellspacing="0">
                            <tr>
                                <td style="width:32px;vertical-align:top;padding-bottom:16px;">
                                    <div style="width:28px;height:28px;background:#6B21A8;border-radius:50%;text-align:center;line-height:28px;color:#fff;font-size:13px;font-weight:700;">1</div>
                                </td>
                                <td style="padding:4px 0 16px 12px;border-bottom:1px solid #f3f4f6;">
                                    <p style="margin:0;font-size:14px;font-weight:600;color:#111827;">We maken je hoesje</p>
                                    <p style="margin:2px 0 0;font-size:13px;color:#9ca3af;">Je design wordt geprint met UV-inkt</p>
                                </td>
                            </tr>
                            <tr>
                                <td style="width:32px;vertical-align:top;padding:16px 0;">
                                    <div style="width:28px;height:28px;background:#A855F7;border-radius:50%;text-align:center;line-height:28px;color:#fff;font-size:13px;font-weight:700;">2</div>
                                </td>
                                <td style="padding:20px 0 16px 12px;border-bottom:1px solid #f3f4f6;">
                                    <p style="margin:0;font-size:14px;font-weight:600;color:#111827;">Kwaliteitscontrole</p>
                                    <p style="margin:2px 0 0;font-size:13px;color:#9ca3af;">Elk hoesje wordt handmatig gecontroleerd</p>
                                </td>
                            </tr>
                            <tr>
                                <td style="width:32px;vertical-align:top;padding-top:16px;">
                                    <div style="width:28px;height:28px;background:#EC4899;border-radius:50%;text-align:center;line-height:28px;color:#fff;font-size:13px;font-weight:700;">3</div>
                                </td>
                                <td style="padding:20px 0 0 12px;">
                                    <p style="margin:0;font-size:14px;font-weight:600;color:#111827;">Verzending binnen 3 werkdagen</p>
                                    <p style="margin:2px 0 0;font-size:13px;color:#9ca3af;">Je ontvangt een track & trace code</p>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>

                <!-- Help section -->
                <tr>
                    <td style="padding:0 40px 32px;">
                        <table width="100%" cellpadding="0" cellspacing="0" style="background:#faf5ff;border-radius:12px;padding:20px;">
                            <tr>
                                <td style="padding:20px;">
                                    <p style="margin:0 0 8px;font-size:14px;font-weight:700;color:#1A0533;">Vragen over je bestelling?</p>
                                    <p style="margin:0;font-size:13px;color:#6b7280;line-height:1.6;">
                                        Reply direct op deze email of stuur een WhatsApp naar
                                        <strong style="color:#1A0533;">06 5885 6578</strong>.
                                        We reageren meestal binnen een uur.
                                    </p>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>

                <!-- Footer -->
                <tr>
                    <td style="background:#1A0533;padding:32px 40px;text-align:center;">
                        <p style="margin:0 0 4px;color:#ffffff;font-size:16px;font-weight:700;">TheArtiCase</p>
                        <p style="margin:0 0 16px;color:rgba(255,255,255,0.5);font-size:12px;">Custom telefoonhoesjes — Made in Holland</p>
                        <table cellpadding="0" cellspacing="0" style="margin:0 auto;">
                            <tr>
                                <td style="padding:0 8px;"><a href="https://thearticase.nl" style="color:#A855F7;font-size:12px;text-decoration:none;">Website</a></td>
                                <td style="color:rgba(255,255,255,0.3);font-size:12px;">|</td>
                                <td style="padding:0 8px;"><a href="https://wa.me/31658856578" style="color:#A855F7;font-size:12px;text-decoration:none;">WhatsApp</a></td>
                                <td style="color:rgba(255,255,255,0.3);font-size:12px;">|</td>
                                <td style="padding:0 8px;"><a href="https://instagram.com/thearticase" style="color:#A855F7;font-size:12px;text-decoration:none;">Instagram</a></td>
                            </tr>
                        </table>
                        <p style="margin:16px 0 0;color:rgba(255,255,255,0.3);font-size:11px;">
                            Hoogeveenlaan 6, 2545 TR Den Haag | KVK 99443619<br>
                            info@thearticase.nl | 06 5885 6578
                        </p>
                    </td>
                </tr>

            </table>
        </td></tr>
    </table>
</body>
</html>
