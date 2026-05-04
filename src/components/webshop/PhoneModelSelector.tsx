'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { ArrowRightIcon, SmartphoneIcon } from '@/components/ui/Icons'
import { brands, getModelsByBrand, getPopularModels } from '@/lib/phone-models'
import Phone3D from './Phone3D'

export default function PhoneModelSelector() {
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null)
  const popular = getPopularModels()
  const models = selectedBrand ? getModelsByBrand(selectedBrand) : []

  return (
    <div>
      {/* Decorative spinning phone */}
      <div className="flex justify-center mb-10">
        <Phone3D size="md" pauseOnHover className="drop-shadow-2xl" />
      </div>

      {/* Brand selector */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {brands.map((brand) => (
          <button
            key={brand}
            onClick={() => setSelectedBrand(brand === selectedBrand ? null : brand)}
            className={`px-6 py-3 rounded-xl font-medium text-sm transition-all min-h-[44px] ${
              selectedBrand === brand
                ? 'bg-brand-purple-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-brand-purple-50 border border-gray-200'
            }`}
          >
            {brand}
          </button>
        ))}
      </div>

      {/* Models grid */}
      <AnimatePresence mode="wait">
        {selectedBrand ? (
          <motion.div
            key={selectedBrand}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {models.map((model) => (
                <Link key={model.slug} href="/webshop/ontwerp">
                  <Card hover className="p-4 text-center group h-full">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-brand-purple-100 text-brand-purple-600 flex items-center justify-center group-hover:bg-cta-gradient group-hover:text-white transition-all">
                      <SmartphoneIcon size={24} />
                    </div>
                    <p className="font-medium text-gray-900 text-sm mb-1">{model.model}</p>
                    {model.popular && <Badge variant="pink" className="text-xs">Populair</Badge>}
                    <p className="text-xs text-brand-purple-600 font-medium mt-2 group-hover:text-brand-pink-500 transition-colors">
                      Ontwerpen →
                    </p>
                  </Card>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button href="/webshop/ontwerp" size="lg">
                Start met Ontwerpen <ArrowRightIcon size={18} />
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="popular"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-center text-gray-500 mb-6">Of kies een populair model:</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {popular.map((model) => (
                <Link key={model.slug} href="/webshop/ontwerp">
                  <Card hover className="p-4 text-center group h-full">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-brand-purple-100 text-brand-purple-600 flex items-center justify-center group-hover:bg-cta-gradient group-hover:text-white transition-all">
                      <SmartphoneIcon size={24} />
                    </div>
                    <p className="font-medium text-gray-900 text-xs mb-0.5">{model.brand}</p>
                    <p className="font-medium text-gray-700 text-sm">{model.model}</p>
                    <p className="text-xs text-brand-purple-600 font-medium mt-2 group-hover:text-brand-pink-500 transition-colors">
                      Ontwerpen →
                    </p>
                  </Card>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Always visible CTA */}
      {!selectedBrand && (
        <div className="text-center mt-10">
          <p className="text-gray-500 text-sm mb-4">Je telefoon staat er niet bij? Geen probleem — we hebben 150+ modellen.</p>
          <Button href="/webshop/ontwerp" size="lg">
            Direct Ontwerpen <ArrowRightIcon size={18} />
          </Button>
        </div>
      )}
    </div>
  )
}
