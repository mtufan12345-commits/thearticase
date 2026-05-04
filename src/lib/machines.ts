import { Machine } from './types'

export const machines: Machine[] = [
  {
    id: 'model-v',
    name: 'ArtiCase Pro',
    slug: 'model-v',
    tagline: 'Het volautomatische printstation',
    description:
      'Volautomatisch printstation met touchscreen. Hoesje ontwerpen en printen in 2,5 minuten. 588 hoesjes capaciteit, voor evenementen en vaste locaties.',
    features: [
      'Groot touchscreen voor zelfbediening',
      'Tot 40 hoesjes per uur',
      'Volautomatisch proces',
      '588 hoesjes capaciteit',
      'CMYK+ kleurenprint',
      'Branded interface mogelijk',
      'Social media deelfunctie',
      'Ingebouwde camera voor selfies',
      'Creditcard betaling mogelijk',
    ],
    specs: [
      { label: 'Afmetingen', value: '130 x 243 x 88 cm' },
      { label: 'Gewicht', value: '330 kg' },
      { label: 'Capaciteit', value: '588 hoesjes' },
      { label: 'Vermogen', value: '450W' },
      { label: 'Stroom', value: '110-220V' },
      { label: 'Printtechnologie', value: 'CMYK+ UV-LED' },
      { label: 'Materiaal', value: 'TPU / Silicone / PC' },
    ],
    price: { from: 395, unit: 'per dagdeel' },
    idealFor: [
      'Bruiloften (100+ gasten)',
      'Bedrijfsevenementen',
      'Festivals',
      "Beurzen & Expo's",
      'Winkelcentra & Stations',
      'Productlanceringen',
    ],
    image: '/images/klanten/fotos/3.jpg',
  },
  {
    id: 'model-p',
    name: 'ArtiCase Go',
    slug: 'model-p',
    tagline: 'Compact en overal inzetbaar',
    description:
      'Compact model met dezelfde printkwaliteit. 315 hoesjes capaciteit, smaller profiel. Ideaal voor kleinere evenementen, pop-ups en winkels.',
    features: [
      'Compacter dan de Pro',
      'Tot 25 hoesjes per uur',
      '315 hoesjes capaciteit',
      'CMYK+ kleurenprint',
      'Creditcard betaling mogelijk',
      'Geschikt voor winkels en pop-ups',
      'Flexibel inzetbaar',
      'Optioneel zonder operator te huren',
    ],
    specs: [
      { label: 'Afmetingen', value: '85 x 92 x 201 cm' },
      { label: 'Gewicht', value: '250 kg' },
      { label: 'Capaciteit', value: '315 hoesjes' },
      { label: 'Vermogen', value: '450W' },
      { label: 'Stroom', value: '110-220V' },
      { label: 'Printtechnologie', value: 'CMYK+ UV-LED' },
      { label: 'Materiaal', value: 'TPU / Silicone / PC' },
    ],
    price: { from: 395, unit: 'per dagdeel' },
    idealFor: [
      'Kleinere feesten (tot 100 gasten)',
      'Pop-up events',
      'Kantoorfeesten',
      'Verjaardagen',
      'Kinderfeesten',
    ],
    image: '/images/machines/kleine-machine.jpg',
  },
]

export function getMachineBySlug(slug: string): Machine | undefined {
  return machines.find((m) => m.slug === slug)
}
