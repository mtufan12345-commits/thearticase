'use client'

import { useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { UploadIcon, SmartphoneIcon, ArrowRightIcon, CheckIcon, ShieldCheckIcon } from '@/components/ui/Icons'
import Phone3D from './Phone3D'
import PaymentMethods, { PaymentMethodsInline } from './PaymentMethods'
import { webshopPricing } from '@/lib/pricing'
import { SITE_CONFIG } from '@/lib/constants'

const templates = [
  { id: 1, name: 'Minimal', color: 'from-gray-100 to-gray-200' },
  { id: 2, name: 'Gradient Purple', color: 'from-brand-purple-600 to-brand-pink-500' },
  { id: 3, name: 'Floral', color: 'from-pink-200 to-rose-300' },
  { id: 4, name: 'Galaxy', color: 'from-indigo-900 to-purple-900' },
  { id: 5, name: 'Marble', color: 'from-gray-200 to-gray-400' },
  { id: 6, name: 'Neon', color: 'from-green-400 to-cyan-400' },
  { id: 7, name: 'Sunset', color: 'from-orange-400 to-pink-500' },
  { id: 8, name: 'Ocean', color: 'from-blue-400 to-teal-400' },
]

const caseTypeLabels = {
  standard: 'Softcase',
  premium: 'Magnetisch',
} as const

export default function CaseDesigner() {
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [checkoutError, setCheckoutError] = useState<string | null>(null)
  const [caseType, setCaseType] = useState<'standard' | 'premium'>('premium')
  const [threeDPrint, setThreeDPrint] = useState(false)
  const [ordered, setOrdered] = useState(false)
  const [loading, setLoading] = useState(false)

  // Customer details
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [street, setStreet] = useState('')
  const [houseNumber, setHouseNumber] = useState('')
  const [postalCode, setPostalCode] = useState('')
  const [city, setCity] = useState('')
  const [phoneModel, setPhoneModel] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)

  const prices = {
    standard: webshopPricing.standard.price,
    premium: webshopPricing.premium.price,
  }

  const extraPrice = threeDPrint ? webshopPricing.extras.threeDPrint.price : 0
  const subtotal = prices[caseType] + extraPrice
  const shippingFree = subtotal >= webshopPricing.shipping.freeAbove
  const shippingCost = shippingFree ? 0 : webshopPricing.shipping.price
  const total = subtotal + shippingCost
  const hasDesign = !!uploadedImage || !!selectedTemplate
  const validPostalCode = /^[1-9][0-9]{3}\s?[A-Za-z]{2}$/.test(postalCode.trim())
  const hasCustomerInfo = customerName.trim() !== '' && customerEmail.trim() !== '' && street.trim() !== '' && houseNumber.trim() !== '' && validPostalCode && city.trim() !== '' && phoneModel.trim() !== ''
  const canCheckout = hasDesign && hasCustomerInfo && acceptTerms

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      const reader = new FileReader()
      reader.onload = (ev) => setUploadedImage(ev.target?.result as string)
      reader.readAsDataURL(file)
      setSelectedTemplate(null)
    }
  }

  const formatPrice = (p: number) => `€${p.toFixed(2).replace('.', ',')}`

  const handleCheckout = async () => {
    if (!canCheckout || loading) return
    setCheckoutError(null)
    setLoading(true)
    try {
      const designType = uploadedImage ? 'Eigen foto' : `Template: ${templates.find(t => t.id === selectedTemplate)?.name}`

      // Layer 1 — pre-submit guard: if user picked "Eigen foto" but no actual
      // File object exists (could happen if state got out of sync with a cached
      ///old bundle), block here with a visible error rather than letting the
      // backend create a half-baked order. Defense-in-depth alongside the
      // server-side check in Laravel CheckoutController.
      if (uploadedImage && !uploadedFile) {
        setCheckoutError(
          'Je foto kon niet worden gekoppeld. Verwijder de foto en upload opnieuw, daarna kun je bestellen.'
        )
        setLoading(false)
        return
      }

      // Layer 2 — upload first, fail loud: silent fallback to designImageUrl=null
      // is what caused Frank's order to land without a printable design. Treat
      // upload failure as a hard checkout error.
      let designImageUrl: string | null = null
      if (uploadedFile) {
        const fd = new FormData()
        fd.append('image', uploadedFile)
        const uploadRes = await fetch('/api/webshop/upload', {
          method: 'POST',
          body: fd,
        })
        if (!uploadRes.ok) {
          const errBody = await uploadRes.json().catch(() => ({}))
          setCheckoutError(
            'Upload van je foto is mislukt: ' +
              (errBody.error || `HTTP ${uploadRes.status}`) +
              '. Probeer het opnieuw of kies een ander bestand.'
          )
          setLoading(false)
          return
        }
        const uploadData = await uploadRes.json()
        designImageUrl = uploadData.imageUrl ?? null
        if (!designImageUrl) {
          setCheckoutError(
            'Upload bevestiging onvolledig — geen URL terug van server. Probeer opnieuw.'
          )
          setLoading(false)
          return
        }
      }

      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          caseType,
          threeDPrint,
          designType,
          designImageUrl,
          amount: total,
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          customerPhone: customerPhone.trim() || undefined,
          phoneModel: phoneModel.trim(),
          shippingAddress: `${street.trim()} ${houseNumber.trim()}, ${postalCode.trim().toUpperCase()} ${city.trim()}`,
        }),
      })
      const data = await res.json()
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl
      } else {
        handleWhatsApp()
      }
    } catch {
      handleWhatsApp()
    } finally {
      setLoading(false)
    }
  }

  const handleWhatsApp = () => {
    const designType = uploadedImage ? 'Eigen foto' : `Template: ${templates.find(t => t.id === selectedTemplate)?.name}`
    const msg = encodeURIComponent(
      `Hoi! Ik wil graag een telefoonhoesje bestellen:\n\n` +
      `Type: ${caseTypeLabels[caseType]} (${formatPrice(prices[caseType])})\n` +
      (threeDPrint ? `3D Print: Ja (+${formatPrice(webshopPricing.extras.threeDPrint.price)})\n` : '') +
      `Design: ${designType}\n` +
      `Totaal: ${formatPrice(total)}\n\n` +
      `Ik stuur mijn foto en telefoonmodel apart door.`
    )
    window.open(`https://wa.me/31658856578?text=${msg}`, '_blank')
    setOrdered(true)
  }

  if (ordered) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-xl mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckIcon size={32} className="text-green-600" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-3">Bestelling Ontvangen</h2>
            <p className="text-gray-600 mb-6">
              Je bestelling wordt verwerkt. Je ontvangt een bevestiging per e-mail. We maken je hoesje en versturen het binnen 3 werkdagen.
            </p>
                {checkoutError && (
                  <div className="mb-3 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">
                    <strong>⚠️ Bestellen niet mogelijk:</strong><br />
                    {checkoutError}
                  </div>
                )}
            <Button href="/webshop" variant="outline">
              Nog een hoesje bestellen
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 bg-gray-50" style={{ isolation: 'isolate', zIndex: 1 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Design tools */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upload */}
            <Card className="p-6">
              <h2 className="font-heading text-xl font-bold text-gray-900 mb-4">Upload Je Foto</h2>
              <label className="block border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-brand-purple-400 hover:bg-brand-purple-50 transition-all">
                <UploadIcon size={40} className="mx-auto text-gray-400 mb-3" />
                <p className="text-gray-600 font-medium mb-1">Klik om een foto te uploaden</p>
                <p className="text-gray-400 text-sm">JPG, PNG of WebP (max 10MB)</p>
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
              {uploadedImage && (
                <p className="text-sm text-green-600 mt-3">Foto geüpload — je ziet de preview rechts.</p>
              )}
            </Card>

            {/* Templates */}
            <Card className="p-6">
              <h2 className="font-heading text-xl font-bold text-gray-900 mb-4">Of Kies een Template</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => { setSelectedTemplate(t.id); setUploadedImage(null) }}
                    className={`aspect-[3/4] rounded-xl bg-gradient-to-br ${t.color} transition-all relative ${
                      selectedTemplate === t.id ? 'ring-2 ring-brand-purple-600 scale-95' : 'hover:scale-95'
                    }`}
                  >
                    <span className="absolute bottom-2 left-0 right-0 text-center text-xs font-medium text-white drop-shadow-md">{t.name}</span>
                  </button>
                ))}
              </div>
            </Card>

            {/* Case type */}
            <Card className="p-6">
              <h2 className="font-heading text-xl font-bold text-gray-900 mb-4">Hoesje Type</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(['standard', 'premium'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setCaseType(type)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      caseType === type
                        ? 'border-brand-purple-600 bg-brand-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <p className="font-semibold text-sm text-gray-900">{caseTypeLabels[type]}</p>
                    <p className="text-brand-purple-600 font-bold mt-1">{formatPrice(prices[type])}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {type === 'standard' && 'Flexibel TPU, zacht en lichtgewicht'}
                      {type === 'premium' && 'MagSafe-compatibel, draadloos opladen'}
                    </p>
                  </button>
                ))}
              </div>
              {/* 3D Print optie */}
              <button
                onClick={() => setThreeDPrint(!threeDPrint)}
                className={`w-full mt-3 p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between ${
                  threeDPrint
                    ? 'border-brand-purple-600 bg-brand-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                    threeDPrint ? 'bg-brand-purple-600 border-brand-purple-600' : 'border-gray-300'
                  }`}>
                    {threeDPrint && <CheckIcon size={12} className="text-white" />}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">3D Print Effect</p>
                    <p className="text-xs text-gray-500 mt-0.5">Geef je hoesje extra diepte</p>
                  </div>
                </div>
                <span className="text-brand-purple-600 font-bold text-sm">+ {formatPrice(webshopPricing.extras.threeDPrint.price)}</span>
              </button>
            </Card>

            {/* Customer details */}
            <Card className="p-6">
              <h2 className="font-heading text-xl font-bold text-gray-900 mb-4">Jouw Gegevens</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Volledige naam *</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Jan de Vries"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-brand-purple-500 focus:ring-1 focus:ring-brand-purple-500 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">E-mailadres *</label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="jan@voorbeeld.nl"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-brand-purple-500 focus:ring-1 focus:ring-brand-purple-500 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Telefoonnummer <span className="text-gray-400">(optioneel)</span></label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="06 1234 5678"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-brand-purple-500 focus:ring-1 focus:ring-brand-purple-500 outline-none transition-colors text-sm"
                  />
                </div>
              </div>
            </Card>

            {/* Shipping address */}
            <Card className="p-6">
              <h2 className="font-heading text-xl font-bold text-gray-900 mb-4">Verzendadres</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Straatnaam *</label>
                  <input
                    type="text"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="Keizersgracht"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-brand-purple-500 focus:ring-1 focus:ring-brand-purple-500 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Huisnr. *</label>
                  <input
                    type="text"
                    value={houseNumber}
                    onChange={(e) => setHouseNumber(e.target.value)}
                    placeholder="42a"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-brand-purple-500 focus:ring-1 focus:ring-brand-purple-500 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Postcode *</label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="1015 AB"
                    maxLength={7}
                    className={`w-full px-4 py-2.5 rounded-xl border focus:ring-1 outline-none transition-colors text-sm ${
                      postalCode && !validPostalCode
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:border-brand-purple-500 focus:ring-brand-purple-500'
                    }`}
                  />
                  {postalCode && !validPostalCode && (
                    <p className="text-xs text-red-500 mt-1">Voer een geldige postcode in (bijv. 1015 AB)</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Plaats *</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Amsterdam"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:border-brand-purple-500 focus:ring-1 focus:ring-brand-purple-500 outline-none transition-colors text-sm"
                  />
                </div>
              </div>
            </Card>

            {/* Phone model */}
            <Card className="p-6">
              <h2 className="font-heading text-xl font-bold text-gray-900 mb-4">Telefoonmodel</h2>
              <p className="text-sm text-gray-500 mb-3">Selecteer je telefoonmodel zodat we het juiste hoesje maken.</p>
              <select
                value={phoneModel}
                onChange={(e) => setPhoneModel(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border focus:ring-1 outline-none transition-colors text-sm appearance-none bg-white ${
                  phoneModel ? 'border-brand-purple-500 text-gray-900' : 'border-gray-300 text-gray-400'
                } focus:border-brand-purple-500 focus:ring-brand-purple-500`}
              >
                <option value="">Kies je telefoonmodel...</option>
                <optgroup label="Apple">
                  <option value="iPhone 16 Pro Max">iPhone 16 Pro Max</option>
                  <option value="iPhone 16 Pro">iPhone 16 Pro</option>
                  <option value="iPhone 16">iPhone 16</option>
                  <option value="iPhone 15 Pro Max">iPhone 15 Pro Max</option>
                  <option value="iPhone 15 Pro">iPhone 15 Pro</option>
                  <option value="iPhone 15">iPhone 15</option>
                  <option value="iPhone 14 Pro Max">iPhone 14 Pro Max</option>
                  <option value="iPhone 14 Pro">iPhone 14 Pro</option>
                  <option value="iPhone 14">iPhone 14</option>
                  <option value="iPhone 13">iPhone 13</option>
                </optgroup>
                <optgroup label="Samsung">
                  <option value="Galaxy S25 Ultra">Galaxy S25 Ultra</option>
                  <option value="Galaxy S25+">Galaxy S25+</option>
                  <option value="Galaxy S25">Galaxy S25</option>
                  <option value="Galaxy S24 Ultra">Galaxy S24 Ultra</option>
                  <option value="Galaxy S24+">Galaxy S24+</option>
                  <option value="Galaxy S24">Galaxy S24</option>
                  <option value="Galaxy A55">Galaxy A55</option>
                  <option value="Galaxy A35">Galaxy A35</option>
                </optgroup>
                <optgroup label="Google">
                  <option value="Pixel 9 Pro">Pixel 9 Pro</option>
                  <option value="Pixel 9">Pixel 9</option>
                  <option value="Pixel 8 Pro">Pixel 8 Pro</option>
                  <option value="Pixel 8">Pixel 8</option>
                </optgroup>
                <optgroup label="Overig">
                  <option value="OnePlus 12">OnePlus 12</option>
                  <option value="Xiaomi 14 Ultra">Xiaomi 14 Ultra</option>
                  <option value="Huawei P60 Pro">Huawei P60 Pro</option>
                  <option value="Anders">Anders (vermeld in notities)</option>
                </optgroup>
              </select>
            </Card>
          </div>

          {/* Right: Preview + checkout */}
          <div>
            <div className="lg:sticky lg:top-20 space-y-4">
              {/* 3D Preview */}
              <Card className="p-6">
                <h2 className="font-heading text-lg font-bold text-gray-900 mb-3">Preview</h2>
                <div className="flex items-center justify-center py-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl min-h-[300px]">
                  <Phone3D
                    size="md"
                    backImage={uploadedImage}
                    backGradient={selectedTemplate ? templates.find(t => t.id === selectedTemplate)?.color : null}
                    pauseOnHover
                  />
                </div>
                {!hasDesign && (
                  <p className="text-center text-xs text-gray-400 mt-3">Upload een foto om je design te zien</p>
                )}
              </Card>

              {/* Order summary */}
              <Card className="p-6">
                <h2 className="font-heading text-lg font-bold text-gray-900 mb-4">Overzicht</h2>
                <div className="space-y-2.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">{caseTypeLabels[caseType]} hoesje</span>
                    <span className="font-medium">{formatPrice(prices[caseType])}</span>
                  </div>
                  {threeDPrint && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">3D Print</span>
                      <span className="font-medium">{formatPrice(webshopPricing.extras.threeDPrint.price)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Verzending</span>
                    <span className={`font-medium ${shippingFree ? 'text-green-600' : ''}`}>
                      {shippingFree ? 'Gratis' : formatPrice(webshopPricing.shipping.price)}
                    </span>
                  </div>
                  <hr className="my-2" />
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900">Totaal</span>
                    <span className="font-heading text-2xl font-bold gradient-text">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                {/* BTW info */}
                <p className="text-xs text-gray-400 mt-3 text-center">Alle prijzen zijn inclusief 21% BTW</p>

                {/* Terms checkbox */}
                <label className="flex items-start gap-2.5 mt-4 cursor-pointer">
                  <div className="mt-0.5">
                    <div
                      onClick={() => setAcceptTerms(!acceptTerms)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                        acceptTerms ? 'bg-brand-purple-600 border-brand-purple-600' : 'border-gray-300'
                      }`}
                    >
                      {acceptTerms && <CheckIcon size={12} className="text-white" />}
                    </div>
                  </div>
                  <span className="text-xs text-gray-600 leading-relaxed">
                    Ik ga akkoord met de{' '}
                    <a href="/voorwaarden" target="_blank" className="text-brand-purple-600 underline">algemene voorwaarden</a>
                    {' '}en het{' '}
                    <a href="/privacy" target="_blank" className="text-brand-purple-600 underline">privacybeleid</a>.
                    Ik weet dat ik 14 dagen herroepingsrecht heb op mijn bestelling.
                  </span>
                </label>

                {/* Checkout button */}
                <button
                  onClick={handleCheckout}
                  disabled={!canCheckout || loading}
                  className="w-full mt-4 flex items-center justify-center gap-2 bg-brand-purple-600 hover:bg-brand-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3.5 px-6 rounded-xl transition-colors min-h-[48px] shadow-lg shadow-brand-purple-600/25"
                >
                  <ShieldCheckIcon size={18} />
                  {loading ? 'Bezig...' : 'Bestelling plaatsen'}
                </button>
                {!canCheckout && hasDesign && (
                  <p className="text-xs text-amber-600 mt-2 text-center">
                    {!hasCustomerInfo ? 'Vul alle verplichte velden in' : 'Accepteer de voorwaarden om te bestellen'}
                  </p>
                )}

                {/* Payment methods */}
                <PaymentMethods size="sm" className="mt-4" />

                {/* Trust indicators */}
                <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                  {[
                    'Veilige SSL-versleutelde betaling',
                    'Binnen 3 werkdagen thuisbezorgd',
                    'Niet tevreden? Geld terug',
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-500">
                      <CheckIcon size={12} className="text-green-500 flex-shrink-0" />
                      {text}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
