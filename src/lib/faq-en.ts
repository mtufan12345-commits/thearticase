import { FAQ } from './types'

export const faqs: FAQ[] = [
  // General (6)
  {
    question: 'What is TheArtiCase?',
    answer:
      'TheArtiCase rents out phone case printers for events. Guests pick a photo and within 2.5 minutes we print it onto a case — in TPU, silicone or hardcase. We come on site anywhere in the Netherlands.',
    category: 'algemeen',
  },
  {
    question: 'How does the printing work?',
    answer:
      'You pick your phone model, upload a photo or take a selfie, and the machine prints it directly onto the case using UV ink. The full process takes around 2.5 minutes. You can choose between TPU, silicone or hardcase (PC).',
    category: 'algemeen',
  },
  {
    question: 'Which phones are supported?',
    answer:
      'More than 200 models, including iPhone 13 through 16 Pro Max, Samsung Galaxy S23 through S25 Ultra, Google Pixel, Huawei, Xiaomi and OnePlus.',
    category: 'algemeen',
  },
  {
    question: 'How good is the print quality?',
    answer:
      'We print with UV-LED technology. Colours are photo-realistic, the print is scratch resistant and does not fade. The cases themselves are made of sturdy polycarbonate.',
    category: 'algemeen',
  },
  {
    question: 'Can I use my own photo?',
    answer:
      'Yes. You can upload your own photo, take a selfie on the spot, or pick one of our templates. Logos and text are also supported.',
    category: 'algemeen',
  },
  {
    question: 'How long does printing take?',
    answer:
      'The full process takes around 2.5 minutes: pick your phone, create your design and print. You can choose between several case types: TPU (flexible), silicone (soft) or hardcase (PC).',
    category: 'algemeen',
  },

  // Rental (5)
  {
    question: 'What does it cost to rent a printer?',
    answer:
      'Rental starts from €395 per half day. Operator, materials and transport are included. Contact us for a custom quote.',
    category: 'verhuur',
  },
  {
    question: 'What is included with the rental?',
    answer:
      'The machine, an operator, cases, ink, setup and teardown, and an agreed number of prints. Extra prints can be added at a surcharge.',
    category: 'verhuur',
  },
  {
    question: 'How far in advance should I book?',
    answer:
      'Ideally 2 weeks ahead. In busy periods (summer, holidays) 4–6 weeks is better. Feel free to call us about last-minute availability.',
    category: 'verhuur',
  },
  {
    question: 'Do you also travel outside the Randstad?',
    answer:
      'Yes, we travel anywhere in the Netherlands. Outside the Randstad we charge a small travel fee.',
    category: 'verhuur',
  },
  {
    question: 'Can I rent the machine without an operator?',
    answer:
      'The ArtiCase Go can be rented without an operator after a short briefing. The ArtiCase Pro always comes with an operator.',
    category: 'verhuur',
  },

  // Machines (4)
  {
    question: 'What is the difference between the ArtiCase Pro and Go?',
    answer:
      'The ArtiCase Pro is a large stand-alone station with touchscreen — perfect for 200+ guests and fixed locations. The ArtiCase Go is compact and flexible, ideal for smaller events and pop-ups. Both deliver the same print quality.',
    category: 'machines',
  },
  {
    question: 'How many cases per hour?',
    answer:
      'The ArtiCase Pro does up to 40 cases per hour, the ArtiCase Go around 25. Over an 8-hour day you can easily produce 200 to 300 cases.',
    category: 'machines',
  },
  {
    question: 'Does the machine need power?',
    answer:
      'Yes, a regular power outlet (110-220V). The ArtiCase Pro needs a flat area of roughly 130x90 cm. The ArtiCase Go needs about 85x92 cm. Both machines are heavy and need a fixed spot.',
    category: 'machines',
  },
  {
    question: 'Can the machine be used outdoors?',
    answer:
      'Only under a cover (tent, canopy). The machines are not waterproof and direct sunlight affects print quality.',
    category: 'machines',
  },

  // Events (5)
  {
    question: 'Is this suitable for a wedding?',
    answer:
      'Absolutely. Guests create a case using a wedding photo or selfie — much more fun than a photo booth, and they will actually use it every day afterwards.',
    category: 'evenementen',
  },
  {
    question: 'Can our company logo go on the cases?',
    answer:
      'Yes, we brand the cases with your logo as background, watermark or design element. We can also customise the machine interface to match your brand.',
    category: 'evenementen',
  },
  {
    question: 'How many guests can you handle in a day?',
    answer:
      'With the ArtiCase Pro up to 300 cases a day (8 hours), with the ArtiCase Go around 200. For larger events we deploy multiple machines.',
    category: 'evenementen',
  },
  {
    question: 'What if a guest already has a case?',
    answer:
      'We provide transparent cases that fit over an existing case, so everyone can join in.',
    category: 'evenementen',
  },
  {
    question: "Suitable for children's parties?",
    answer:
      'Yes, children from 8 years old can operate the machine themselves. We offer kid-friendly templates. A popular creative activity.',
    category: 'evenementen',
  },

  // Pricing (3)
  {
    question: 'Are there discounts for large volumes?',
    answer:
      'Yes, over 100 prints you get a lower rate per case. Returning clients also get discounts. Request a quote.',
    category: 'pricing',
  },
  {
    question: 'What does a webshop case cost?',
    answer:
      'Between €19.95 and €34.95, depending on model and finish. Free shipping over €25.',
    category: 'pricing',
  },
  {
    question: 'Is a deposit required?',
    answer:
      '30% at booking to secure your date. The remainder is invoiced after the event. Webshop orders are paid immediately.',
    category: 'pricing',
  },
]

export function getFaqsByCategory(category: string): FAQ[] {
  return faqs.filter((faq) => faq.category === category)
}

export function getTopFaqs(count: number = 5): FAQ[] {
  return faqs.slice(0, count)
}
