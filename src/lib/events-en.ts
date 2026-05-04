import { EventType } from './types'

export const eventTypes: EventType[] = [
  {
    id: 'bruiloft',
    name: 'Wedding',
    slug: 'bruiloft',
    description:
      'Give your guests a unique keepsake from your big day. Custom cases featuring your names, wedding date or a photo of the couple.',
    icon: 'heart',
    features: [
      'Personalised wedding designs',
      'Photo of the couple on every case',
      'Your names and date as design',
      'A modern guest book alternative',
      'Professional operator on site',
    ],
    image: '/images/events/bruiloft.jpg',
  },
  {
    id: 'bedrijfsfeest',
    name: 'Corporate event',
    slug: 'bedrijfsfeest',
    description:
      'Strengthen your employer branding with branded phone cases. The perfect activity for staff parties, team-building and anniversaries.',
    icon: 'building',
    features: [
      'Fully branded with company logo',
      'Corporate templates available',
      'Team photos and group shots',
      'Ideal for 50–500 employees',
      'Invoiced to your company',
    ],
    image: '/images/events/bedrijfsfeest.jpg',
  },
  {
    id: 'festival',
    name: 'Festival',
    slug: 'festival',
    description:
      'Pull visitors to your booth with an interactive phone case printer. The ultimate festival activation your guests will not forget.',
    icon: 'music',
    features: [
      'High throughput (40+ cases/hour)',
      'Festival-proof setup',
      'Branded with festival logo',
      'Social media integration',
      'Multiple machines possible',
    ],
    image: '/images/events/festival.jpg',
  },
  {
    id: 'beurs',
    name: 'Trade show & Expo',
    slug: 'beurs',
    description:
      'Generate leads and attract visitors to your booth. A branded phone case is the most effective giveaway at trade shows and expos.',
    icon: 'target',
    features: [
      'Lead generation via registration',
      'Fully branded interface',
      'Compact format for exhibition stands',
      'Data capture option',
      'ROI tracking',
    ],
    image: '/images/events/beurs.jpg',
  },
]
