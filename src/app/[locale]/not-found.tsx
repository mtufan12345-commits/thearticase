import Button from '@/components/ui/Button'
import { ArrowRightIcon } from '@/components/ui/Icons'

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-hero-gradient">
      <div className="text-center px-4">
        <h1 className="font-heading text-8xl font-bold text-white mb-4">404</h1>
        <p className="text-xl text-white/70 mb-8 max-w-md mx-auto">
          Deze pagina bestaat niet. Misschien is de URL veranderd, of heb je een typfout gemaakt.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/" size="lg">
            Naar Home <ArrowRightIcon size={18} />
          </Button>
          <Button href="/contact" variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 hover:text-white">
            Contact
          </Button>
        </div>
      </div>
    </section>
  )
}
