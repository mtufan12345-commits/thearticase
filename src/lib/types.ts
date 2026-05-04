export interface FAQ {
  question: string
  answer: string
  category?: string
}

export interface Testimonial {
  name: string
  role: string
  company?: string
  text: string
  rating: number
  eventType?: string
}

export interface Machine {
  id: string
  name: string
  slug: string
  tagline: string
  description: string
  features: string[]
  specs: { label: string; value: string }[]
  price: { from: number; unit: string }
  idealFor: string[]
  image: string
}

export interface EventType {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  features: string[]
  image: string
}

export interface PricingTier {
  name: string
  price: number | null
  unit: string
  features: string[]
  popular?: boolean
  cta: string
}

export interface PhoneModel {
  brand: string
  model: string
  slug: string
  popular?: boolean
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  author: string
  authorRole: string
  category: string
  image: string
  readTime: number
}

export interface NavLink {
  label: string
  href: string
  children?: { label: string; href: string }[]
}
