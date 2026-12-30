<template>
  <RouterLink
    :to="'/voitures/' + car.id"
    class="block bg-brand-gray border border-brand-border rounded-xl overflow-hidden hover:border-brand-red/60 transition-colors duration-300 hover:-translate-y-1 transition-transform group ltr:text-left rtl:text-right"
  >
    <!-- Image Area -->
    <div class="h-70 sm:h-72 bg-brand-input relative overflow-hidden">
      <!-- Image -->
      <img
        v-if="car.images && car.images.length > 0"
        :src="getImageUrl(car.images[0], { width: 600, height: 450 })"
        :alt="car.make + ' ' + car.model"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <!-- Placeholder -->
      <div v-else class="w-full h-full flex items-center justify-center">
        <svg class="w-16 h-16 text-[#2A2A2A]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
        </svg>
      </div>

      <!-- Badges -->
      <span
        v-if="car.featured"
        class="absolute top-3 ltr:left-3 rtl:right-3 bg-brand-red text-white font-sans font-semibold text-xs px-2 py-1 z-10 rounded-sm tracking-wider"
      >
        {{ t('card.featured') }}
      </span>

      <span
        v-if="car.condition === 'new'"
        class="absolute top-3 ltr:right-3 rtl:left-3 bg-brand-silver text-brand-black font-sans text-xs px-2 py-1 z-10 rounded-sm"
      >
        {{ t('card.new') }}
      </span>
      <span
        v-else
        class="absolute top-3 ltr:right-3 rtl:left-3 bg-brand-gray border border-brand-border text-gray-400 font-sans text-xs px-2 py-1 z-10 rounded-sm"
      >
        {{ t('card.used') }}
      </span>
    </div>

    <!-- Card Body -->
    <div class="p-4">
      <div class="font-display font-semibold text-brand-red text-xs uppercase tracking-widest mb-1">{{ car.make }}</div>
      <div class="font-display font-semibold text-white text-lg">{{ car.model }} {{ car.year }}</div>
      <div class="font-sans text-brand-white font-bold text-base mt-1 mb-3">
        <span v-if="car.price">{{ formatPrice(car.price) }} DZD</span>
        <span v-else>{{ t('card.contact_showroom') }}</span>
      </div>

      <!-- Divider -->
      <div class="border-t border-brand-border my-3"></div>

      <!-- Specs Row -->
      <div class="flex flex-wrap gap-2">
        <span class="font-sans text-xs text-gray-500 bg-brand-input px-2 py-1 rounded">
          {{ formatMileage(car.mileage) }}
        </span>
        <span v-if="car.fuel_type" class="font-sans text-xs text-gray-500 bg-brand-input px-2 py-1 rounded">
          {{ car.fuel_type }}
        </span>
        <span v-if="car.transmission" class="font-sans text-xs text-gray-500 bg-brand-input px-2 py-1 rounded">
          {{ car.transmission }}
        </span>
        <span v-if="car.body_type" class="font-sans text-xs text-gray-500 bg-brand-input px-2 py-1 rounded">
          {{ car.body_type }}
        </span>
      </div>

      <!-- Bottom Link -->
      <div class="flex items-center justify-between mt-3">
        <span class="font-sans text-brand-silver text-xs group-hover:text-white transition-colors flex items-center gap-1">
          <span>{{ t('card.view_details') }}</span>
          <span class="inline-block transition-transform duration-200 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">&rarr;</span>
        </span>
        <div class="w-7 h-7 rounded-full bg-wa-green flex items-center justify-center">
          <svg class="w-4 h-4 text-white fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.112 1.523 5.836L.057 23.855a.5.5 0 0 0 .617.617l5.973-1.462A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.805 9.805 0 0 1-5.031-1.386l-.357-.212-3.717.91.929-3.618-.234-.375A9.805 9.805 0 0 1 2.182 12C2.182 6.568 6.568 2.182 12 2.182S21.818 6.568 21.818 12 17.432 21.818 12 21.818z"/>
          </svg>
        </div>
      </div>
    </div>
  </RouterLink>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getImageUrl } from '../../lib/cloudinary.js'

const { t, locale } = useI18n()

const props = defineProps({
  car: {
    type: Object,
    required: true,
  }
})

function formatPrice(price) {
  if (!price) return '0'
  const localeString = locale.value === 'ar' ? 'ar-DZ' : (locale.value === 'en' ? 'en-US' : 'fr-DZ')
  return new Intl.NumberFormat(localeString).format(price)
}

function formatMileage(mileage) {
  const value = mileage || 0
  const formattedValue = formatPrice(value)
  return locale.value === 'ar' ? `${formattedValue} كم` : `${formattedValue} km`
}
</script>
