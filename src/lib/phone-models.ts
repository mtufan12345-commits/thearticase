import { PhoneModel } from './types'

export const phoneModels: PhoneModel[] = [
  // Apple iPhone
  { brand: 'Apple', model: 'iPhone 16 Pro Max', slug: 'iphone-16-pro-max', popular: true },
  { brand: 'Apple', model: 'iPhone 16 Pro', slug: 'iphone-16-pro', popular: true },
  { brand: 'Apple', model: 'iPhone 16', slug: 'iphone-16', popular: true },
  { brand: 'Apple', model: 'iPhone 16 Plus', slug: 'iphone-16-plus' },
  { brand: 'Apple', model: 'iPhone 15 Pro Max', slug: 'iphone-15-pro-max', popular: true },
  { brand: 'Apple', model: 'iPhone 15 Pro', slug: 'iphone-15-pro' },
  { brand: 'Apple', model: 'iPhone 15', slug: 'iphone-15' },
  { brand: 'Apple', model: 'iPhone 14 Pro Max', slug: 'iphone-14-pro-max' },
  { brand: 'Apple', model: 'iPhone 14 Pro', slug: 'iphone-14-pro' },
  { brand: 'Apple', model: 'iPhone 14', slug: 'iphone-14' },
  { brand: 'Apple', model: 'iPhone 13', slug: 'iphone-13' },

  // Samsung
  { brand: 'Samsung', model: 'Galaxy S25 Ultra', slug: 'galaxy-s25-ultra', popular: true },
  { brand: 'Samsung', model: 'Galaxy S25+', slug: 'galaxy-s25-plus', popular: true },
  { brand: 'Samsung', model: 'Galaxy S25', slug: 'galaxy-s25' },
  { brand: 'Samsung', model: 'Galaxy S24 Ultra', slug: 'galaxy-s24-ultra', popular: true },
  { brand: 'Samsung', model: 'Galaxy S24+', slug: 'galaxy-s24-plus' },
  { brand: 'Samsung', model: 'Galaxy S24', slug: 'galaxy-s24' },
  { brand: 'Samsung', model: 'Galaxy S23 Ultra', slug: 'galaxy-s23-ultra' },
  { brand: 'Samsung', model: 'Galaxy S23', slug: 'galaxy-s23' },
  { brand: 'Samsung', model: 'Galaxy A55', slug: 'galaxy-a55' },
  { brand: 'Samsung', model: 'Galaxy A35', slug: 'galaxy-a35' },

  // Google
  { brand: 'Google', model: 'Pixel 9 Pro', slug: 'pixel-9-pro', popular: true },
  { brand: 'Google', model: 'Pixel 9', slug: 'pixel-9' },
  { brand: 'Google', model: 'Pixel 8 Pro', slug: 'pixel-8-pro' },
  { brand: 'Google', model: 'Pixel 8', slug: 'pixel-8' },

  // OnePlus
  { brand: 'OnePlus', model: 'OnePlus 12', slug: 'oneplus-12' },
  { brand: 'OnePlus', model: 'OnePlus Nord 4', slug: 'oneplus-nord-4' },

  // Xiaomi
  { brand: 'Xiaomi', model: 'Xiaomi 14 Ultra', slug: 'xiaomi-14-ultra' },
  { brand: 'Xiaomi', model: 'Redmi Note 13 Pro', slug: 'redmi-note-13-pro' },

  // Huawei
  { brand: 'Huawei', model: 'P60 Pro', slug: 'huawei-p60-pro' },
]

export const brands = Array.from(new Set(phoneModels.map((p) => p.brand)))

export function getModelsByBrand(brand: string): PhoneModel[] {
  return phoneModels.filter((p) => p.brand === brand)
}

export function getPopularModels(): PhoneModel[] {
  return phoneModels.filter((p) => p.popular)
}
