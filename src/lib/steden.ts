export interface StadData {
  slug: string
  naam: string
  regio: string
  intro: string
  body: string
  evenementen: string
  cta: string
}

export const steden: StadData[] = [
  {
    slug: 'amsterdam',
    naam: 'Amsterdam',
    regio: 'Noord-Holland',
    intro: 'Telefoonhoesje printer huren in Amsterdam? Wij komen met onze machine naar je locatie in Amsterdam en omgeving. Van het Vondelpark tot de Zuidas — we staan overal.',
    body: 'Amsterdam is de stad van evenementen. Bruiloften aan de grachten, bedrijfsfeesten op de Zuidas, festivals in het Westerpark en beurzen in de RAI. Wij zijn er regelmatig en kennen de stad goed. Laden en lossen, parkeren, opbouwen — we weten hoe het werkt in Amsterdam.',
    evenementen: 'RAI Amsterdam, Westerpark, NDSM-werf, Zuidas kantoren, grachtenpanden',
    cta: 'Evenement in Amsterdam?',
  },
  {
    slug: 'rotterdam',
    naam: 'Rotterdam',
    regio: 'Zuid-Holland',
    intro: 'Telefoonhoesje printer huren in Rotterdam? Wij komen op locatie met onze printer. Van de Kop van Zuid tot Kralingen — we staan waar jij ons nodig hebt.',
    body: 'Rotterdam is een stad die durft. Hier worden nieuwe dingen geprobeerd, en een telefoonhoesje printer past daar goed bij. We staan op bedrijfsevents aan de Maas, op feesten in de Markthal-buurt en op beurzen in Ahoy. Parkeren en laden/lossen regelen we zelf.',
    evenementen: 'Ahoy Rotterdam, De Kuip, Kop van Zuid, Markthal, Erasmusbrug-locaties',
    cta: 'Evenement in Rotterdam?',
  },
  {
    slug: 'den-haag',
    naam: 'Den Haag',
    regio: 'Zuid-Holland',
    intro: 'Telefoonhoesje printer huren in Den Haag? Van Scheveningen tot het Centrum — wij komen naar je evenement met onze machine. Inclusief operator en materialen.',
    body: 'Den Haag combineert strand, stad en overheid. We staan op strandfeesten in Scheveningen, zakelijke events bij ministeries en bedrijfsfeesten in het centrum. De stad is compact, dus opbouwtijd is kort. Parkeerontheffing regelen we zelf als dat nodig is.',
    evenementen: 'World Forum, Kurhaus Scheveningen, Binnenhof-omgeving, Haagse kantoren',
    cta: 'Evenement in Den Haag?',
  },
  {
    slug: 'utrecht',
    naam: 'Utrecht',
    regio: 'Utrecht',
    intro: 'Telefoonhoesje printer huren in Utrecht? Wij komen op locatie, van de Jaarbeurs tot de Oudegracht. Inclusief operator en alle materialen.',
    body: 'Utrecht ligt centraal in Nederland en is makkelijk bereikbaar. Dat maakt het een populaire stad voor evenementen. We staan regelmatig op beurzen in de Jaarbeurs, op feesten langs de Oudegracht en op bedrijfsevents op kantoorlocaties rond Utrecht. Opbouwtijd: gemiddeld 30 minuten.',
    evenementen: 'Jaarbeurs Utrecht, TivoliVredenburg, Oudegracht-locaties, De Uithof',
    cta: 'Evenement in Utrecht?',
  },
  {
    slug: 'eindhoven',
    naam: 'Eindhoven',
    regio: 'Noord-Brabant',
    intro: 'Telefoonhoesje printer huren in Eindhoven? Wij zitten in de buurt en komen snel naar je locatie. Van Strijp-S tot de High Tech Campus.',
    body: 'Eindhoven is onze thuisbasis. We kennen de stad en de evenementlocaties hier het beste. Strijp-S, de High Tech Campus, het Evoluon — we hebben er gestaan. Omdat we lokaal zijn, zijn de reiskosten voor Eindhoven en omgeving lager. Dat scheelt in je budget.',
    evenementen: 'Evoluon, Strijp-S, High Tech Campus, Klokgebouw, Van Abbemuseum',
    cta: 'Evenement in Eindhoven?',
  },
  {
    slug: 'groningen',
    naam: 'Groningen',
    regio: 'Groningen',
    intro: 'Telefoonhoesje printer huren in Groningen? Wij komen ook in het noorden. Van de Grote Markt tot Zernike Campus — we staan overal.',
    body: 'Groningen is een studentenstad met veel feesten en evenementen. We komen graag naar het noorden voor bruiloften, studentenfeesten, bedrijfsevents en festivals. De reistijd is wat langer, maar we plannen dat ruim in. Groningen heeft altijd energie, en dat past bij wat wij doen.',
    evenementen: 'MartiniPlaza, Grote Markt, Noorderplantsoen, Zernike Campus',
    cta: 'Evenement in Groningen?',
  },
  {
    slug: 'breda',
    naam: 'Breda',
    regio: 'Noord-Brabant',
    intro: 'Telefoonhoesje printer huren in Breda? Wij komen naar je evenement in Breda en omgeving. Brabantse gezelligheid met een custom hoesje erbij.',
    body: 'Breda is een gezellige Brabantse stad met een actieve evenementenscene. Carnaval, bedrijfsfeesten, bruiloften in het Mastbos — er is altijd wat te doen. We zijn snel ter plaatse vanuit Eindhoven en kennen de regio goed. Laden en lossen in het centrum regelen we.',
    evenementen: 'Chassé Theater, Grote Kerk, Mastbos, Breepark',
    cta: 'Evenement in Breda?',
  },
  {
    slug: 'arnhem',
    naam: 'Arnhem',
    regio: 'Gelderland',
    intro: 'Telefoonhoesje printer huren in Arnhem? Wij komen naar je locatie in Arnhem en de Veluwe. Van het centrum tot Papendal.',
    body: 'Arnhem en de Veluwe zijn populair voor bedrijfsuitjes en bruiloften. We komen naar evenementen in Arnhem centrum, op Papendal, bij Burgers Zoo en op locaties in de groene omgeving. De combinatie van natuur en evenement werkt goed — gasten maken buiten een foto en printen die op een hoesje.',
    evenementen: 'Papendal, Musis, Burgers Zoo, GelreDome, Veluwe-locaties',
    cta: 'Evenement in Arnhem?',
  },
]

export function getStad(slug: string): StadData | undefined {
  return steden.find(s => s.slug === slug)
}
