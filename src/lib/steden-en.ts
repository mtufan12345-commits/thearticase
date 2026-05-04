import { StadData } from './steden'

export type { StadData }

export const steden: StadData[] = [
  {
    slug: 'amsterdam',
    naam: 'Amsterdam',
    regio: 'North Holland',
    intro:
      'Looking to rent a phone case printer in Amsterdam? We bring our machine to your venue anywhere in Amsterdam and around. From Vondelpark to the Zuidas — we are there.',
    body:
      'Amsterdam is an event city. Weddings along the canals, corporate parties on the Zuidas, festivals in the Westerpark and trade shows at the RAI. We are there regularly and know the city well. Loading, parking, set-up — we know how it works in Amsterdam.',
    evenementen:
      'RAI Amsterdam, Westerpark, NDSM-werf, Zuidas offices, canal houses',
    cta: 'Event in Amsterdam?',
  },
  {
    slug: 'rotterdam',
    naam: 'Rotterdam',
    regio: 'South Holland',
    intro:
      'Want to rent a phone case printer in Rotterdam? We come on site with our printer. From Kop van Zuid to Kralingen — we are there wherever you need us.',
    body:
      'Rotterdam is a bold city. New things get tried here, and a phone case printer fits right in. We set up at corporate events by the Maas, parties near the Markthal and trade shows at Ahoy. We handle parking and loading ourselves.',
    evenementen:
      'Ahoy Rotterdam, De Kuip, Kop van Zuid, Markthal, Erasmus Bridge venues',
    cta: 'Event in Rotterdam?',
  },
  {
    slug: 'den-haag',
    naam: 'The Hague',
    regio: 'South Holland',
    intro:
      'Looking to rent a phone case printer in The Hague? From Scheveningen to the city centre — we come to your event with our machine. Includes operator and materials.',
    body:
      'The Hague combines beach, city and government. We set up at beach parties in Scheveningen, business events at ministries and corporate parties in the centre. The city is compact, so set-up is quick. We arrange parking permits ourselves if needed.',
    evenementen:
      'World Forum, Kurhaus Scheveningen, Binnenhof area, offices across The Hague',
    cta: 'Event in The Hague?',
  },
  {
    slug: 'utrecht',
    naam: 'Utrecht',
    regio: 'Utrecht',
    intro:
      'Renting a phone case printer in Utrecht? We come on site, from the Jaarbeurs to the Oudegracht. Operator and all materials included.',
    body:
      'Utrecht sits in the centre of the Netherlands and is easy to reach. That makes it a popular event city. We regularly set up for trade shows at the Jaarbeurs, parties along the Oudegracht and corporate events at offices around Utrecht. Average set-up: 30 minutes.',
    evenementen:
      'Jaarbeurs Utrecht, TivoliVredenburg, Oudegracht venues, De Uithof',
    cta: 'Event in Utrecht?',
  },
  {
    slug: 'eindhoven',
    naam: 'Eindhoven',
    regio: 'North Brabant',
    intro:
      'Need a phone case printer in Eindhoven? We are based nearby and arrive fast on site. From Strijp-S to the High Tech Campus.',
    body:
      'Eindhoven is our home base. We know the city and the event venues here best. Strijp-S, the High Tech Campus, the Evoluon — we have been there. Because we are local, travel costs for Eindhoven and surroundings are lower. That helps your budget.',
    evenementen:
      'Evoluon, Strijp-S, High Tech Campus, Klokgebouw, Van Abbemuseum',
    cta: 'Event in Eindhoven?',
  },
  {
    slug: 'groningen',
    naam: 'Groningen',
    regio: 'Groningen',
    intro:
      'Want a phone case printer in Groningen? We also travel up north. From the Grote Markt to the Zernike Campus — we are there.',
    body:
      'Groningen is a student city with plenty of parties and events. We happily travel north for weddings, student parties, corporate events and festivals. Travel time is a bit longer but we schedule it generously. Groningen always has energy, and that matches what we do.',
    evenementen:
      'MartiniPlaza, Grote Markt, Noorderplantsoen, Zernike Campus',
    cta: 'Event in Groningen?',
  },
  {
    slug: 'breda',
    naam: 'Breda',
    regio: 'North Brabant',
    intro:
      'Phone case printer in Breda? We come to your event in Breda and surroundings. Brabant hospitality with a custom case on top.',
    body:
      'Breda is a welcoming Brabant city with an active event scene. Carnival, corporate parties, weddings in the Mastbos — something is always happening. We arrive quickly from Eindhoven and know the region well. We handle loading in the centre ourselves.',
    evenementen: 'Chassé Theater, Grote Kerk, Mastbos, Breepark',
    cta: 'Event in Breda?',
  },
  {
    slug: 'arnhem',
    naam: 'Arnhem',
    regio: 'Gelderland',
    intro:
      'Renting a phone case printer in Arnhem? We come to your venue in Arnhem and the Veluwe. From the centre to Papendal.',
    body:
      'Arnhem and the Veluwe are popular for corporate outings and weddings. We come to events in Arnhem centre, at Papendal, at Burgers Zoo and at venues in the green surroundings. The mix of nature and event works well — guests snap a photo outside and print it on a case.',
    evenementen: 'Papendal, Musis, Burgers Zoo, GelreDome, Veluwe venues',
    cta: 'Event in Arnhem?',
  },
]

export function getStad(slug: string): StadData | undefined {
  return steden.find((s) => s.slug === slug)
}
