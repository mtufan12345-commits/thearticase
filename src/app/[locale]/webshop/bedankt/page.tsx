import { Metadata } from 'next'
import Button from '@/components/ui/Button'
import { CheckIcon, ArrowRightIcon } from '@/components/ui/Icons'

export const metadata: Metadata = {
  title: 'Bedankt voor je bestelling',
  robots: { index: false },
}

export default function BedanktPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckIcon size={40} className="text-green-600" />
        </div>
        <h1 className="font-heading text-2xl font-bold text-gray-900 mb-3">
          Bedankt voor je bestelling!
        </h1>
        <p className="text-gray-600 mb-2">
          Je betaling is ontvangen. We gaan direct aan de slag met je hoesje.
        </p>
        <p className="text-gray-500 text-sm mb-8">
          Je ontvangt een bevestiging per e-mail. Verzending binnen 3 werkdagen.
        </p>
        <div className="space-y-3">
          <Button href="/webshop" className="w-full justify-center">
            Nog een hoesje bestellen <ArrowRightIcon size={16} />
          </Button>
          <Button href="/" variant="outline" className="w-full justify-center">
            Terug naar home
          </Button>
        </div>
      </div>
    </div>
  )
}
