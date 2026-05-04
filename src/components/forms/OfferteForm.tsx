'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslations } from 'next-intl'
import Button from '@/components/ui/Button'
import { CheckIcon } from '@/components/ui/Icons'

export default function OfferteForm() {
  const t = useTranslations('offerteForm')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const schema = z.object({
    naam: z.string().min(2, t('errors.nameMin')),
    email: z.string().email(t('errors.emailInvalid')),
    telefoon: z.string().min(10, t('errors.phoneMin')),
    bedrijf: z.string().optional(),
    eventType: z.string().min(1, t('errors.eventTypeRequired')),
    datum: z.string().optional(),
    aantalGasten: z.string().optional(),
    machine: z.string().optional(),
    bericht: z.string().min(10, t('errors.messageMin')),
  })

  type FormData = z.infer<typeof schema>

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch('/api/offerte', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Verzenden mislukt')
      setSubmitted(true)
    } catch {
      setError(t('errors.sendFailed'))
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
          <CheckIcon size={32} />
        </div>
        <h3 className="font-heading text-2xl font-bold text-gray-900 mb-2">{t('success.title')}</h3>
        <p className="text-gray-600">{t('success.body')}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('labels.name')}</label>
          <input {...register('naam')} required aria-required="true" className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-purple-400 focus:border-transparent outline-none transition-all" placeholder={t('placeholders.name')} />
          {errors.naam && <p className="text-red-500 text-sm mt-1">{errors.naam.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('labels.email')}</label>
          <input {...register('email')} type="email" required aria-required="true" className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-purple-400 focus:border-transparent outline-none transition-all" placeholder={t('placeholders.email')} />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('labels.phone')}</label>
          <input {...register('telefoon')} type="tel" required aria-required="true" className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-purple-400 focus:border-transparent outline-none transition-all" placeholder={t('placeholders.phone')} />
          {errors.telefoon && <p className="text-red-500 text-sm mt-1">{errors.telefoon.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('labels.company')}</label>
          <input {...register('bedrijf')} className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-purple-400 focus:border-transparent outline-none transition-all" placeholder={t('placeholders.company')} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('labels.eventType')}</label>
          <select {...register('eventType')} required aria-required="true" className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-purple-400 focus:border-transparent outline-none transition-all bg-white">
            <option value="">{t('placeholders.select')}</option>
            <option value="bruiloft">{t('eventTypes.bruiloft')}</option>
            <option value="bedrijfsfeest">{t('eventTypes.bedrijfsfeest')}</option>
            <option value="festival">{t('eventTypes.festival')}</option>
            <option value="beurs">{t('eventTypes.beurs')}</option>
            <option value="verjaardag">{t('eventTypes.verjaardag')}</option>
            <option value="anders">{t('eventTypes.anders')}</option>
          </select>
          {errors.eventType && <p className="text-red-500 text-sm mt-1">{errors.eventType.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('labels.date')}</label>
          <input {...register('datum')} type="date" className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-purple-400 focus:border-transparent outline-none transition-all" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('labels.guests')}</label>
          <select {...register('aantalGasten')} className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-purple-400 focus:border-transparent outline-none transition-all bg-white">
            <option value="">{t('placeholders.select')}</option>
            <option value="1-50">1 - 50</option>
            <option value="50-100">50 - 100</option>
            <option value="100-200">100 - 200</option>
            <option value="200-500">200 - 500</option>
            <option value="500+">500+</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('labels.machine')}</label>
        <select {...register('machine')} className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-purple-400 focus:border-transparent outline-none transition-all bg-white">
          <option value="">{t('machineOptions.none')}</option>
          <option value="model-v">{t('machineOptions.modelV')}</option>
          <option value="model-p">{t('machineOptions.modelP')}</option>
          <option value="beide">{t('machineOptions.beide')}</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('labels.message')}</label>
        <textarea {...register('bericht')} required aria-required="true" minLength={10} rows={4} className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-purple-400 focus:border-transparent outline-none transition-all resize-none" placeholder={t('placeholders.message')} />
        {errors.bericht && <p className="text-red-500 text-sm mt-1">{errors.bericht.message}</p>}
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <Button type="submit" size="lg" className="w-full justify-center" disabled={isSubmitting}>
        {isSubmitting ? t('submitting') : t('submit')}
      </Button>

      <p className="text-xs text-gray-500 text-center">
        {t('disclaimer')}
      </p>
    </form>
  )
}
