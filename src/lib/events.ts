import { EventType } from './types'

export const eventTypes: EventType[] = [
  {
    id: 'bruiloft',
    name: 'Bruiloft',
    slug: 'bruiloft',
    description:
      'Geef je gasten een uniek aandenken aan jullie grote dag. Custom hoesjes met jullie namen, trouwdatum of een foto van het bruidspaar.',
    icon: 'heart',
    features: [
      'Gepersonaliseerde trouwdesigns',
      'Foto van het bruidspaar op elk hoesje',
      'Jullie namen en datum als design',
      'Gastenboek-alternatief',
      'Professionele operator aanwezig',
    ],
    image: '/images/events/bruiloft.jpg',
  },
  {
    id: 'bedrijfsfeest',
    name: 'Bedrijfsfeest',
    slug: 'bedrijfsfeest',
    description:
      'Versterk je employer branding met branded telefoonhoesjes. De perfecte activiteit voor personeelsfeesten, teambuilding en jubilea.',
    icon: 'building',
    features: [
      'Volledig branded met bedrijfslogo',
      'Corporate templates beschikbaar',
      "Teamfoto's en groepsfoto's",
      'Ideaal voor 50-500 medewerkers',
      'Factuur op bedrijfsnaam',
    ],
    image: '/images/events/bedrijfsfeest.jpg',
  },
  {
    id: 'festival',
    name: 'Festival',
    slug: 'festival',
    description:
      'Trek bezoekers naar je stand met een interactieve telefoonhoesje printer. De ultieme festival-activatie die gasten niet vergeten.',
    icon: 'music',
    features: [
      'Hoge doorvoer (40+ hoesjes/uur)',
      'Festival-proof setup',
      'Branded met festival logo',
      'Social media integratie',
      'Meerdere machines mogelijk',
    ],
    image: '/images/events/festival.jpg',
  },
  {
    id: 'beurs',
    name: 'Beurs & Expo',
    slug: 'beurs',
    description:
      "Genereer leads en trek bezoekers naar je stand. Een branded telefoonhoesje is de meest effectieve give-away op beurzen en expo's.",
    icon: 'target',
    features: [
      'Lead generation via registratie',
      'Volledig branded interface',
      'Compact formaat voor beursstand',
      'Data capture mogelijkheid',
      'ROI-tracking',
    ],
    image: '/images/events/beurs.jpg',
  },
]
