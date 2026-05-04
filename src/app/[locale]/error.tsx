'use client'

import Button from '@/components/ui/Button'

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-hero-gradient">
      <div className="text-center px-4">
        <h1 className="font-heading text-6xl font-bold text-white mb-4">Oeps</h1>
        <p className="text-xl text-white/70 mb-8 max-w-md mx-auto">
          Er ging iets mis. Probeer het opnieuw of neem contact met ons op.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button onClick={reset} size="lg">
            Opnieuw Proberen
          </Button>
          <Button href="/contact" variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 hover:text-white">
            Contact
          </Button>
        </div>
      </div>
    </section>
  )
}
