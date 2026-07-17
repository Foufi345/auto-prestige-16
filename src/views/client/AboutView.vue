<template>
  <div class="bg-brand-black">
    <NavBar />

    <!-- HERO -->
    <section class="relative bg-brand-black pt-32 pb-20 px-4 md:px-8 lg:px-16 overflow-hidden">
      <div class="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand-silver/5 blur-3xl pointer-events-none" />
      <div class="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-brand-gold/5 blur-3xl pointer-events-none" />
      <div class="relative z-10 max-w-3xl ltr:text-left rtl:text-right">
        <p class="font-sans text-gray-600 text-xs mb-4">
          {{ t('about.breadcrumb_home') }} › {{ t('about.breadcrumb_about') }}
        </p>
        <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-3">
          {{ t('about.tagline') }}
        </p>
        <h1 class="font-serif text-white text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
          {{ t('about.title') }}
        </h1>
        <p class="font-sans text-gray-400 text-base md:text-lg leading-relaxed">
          {{ t('about.description') }}
        </p>
      </div>
    </section>
    <div class="border-b border-brand-border" />

    <!-- VALUES -->
    <section class="bg-brand-black py-20 px-4 md:px-8 lg:px-16">
      <div class="text-center mb-14">
        <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-3">{{ t('about.values_tagline') }}</p>
        <h2 class="font-serif text-white text-3xl md:text-4xl">{{ t('about.values_title') }}</h2>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        <div
          v-for="v in values"
          :key="v.title"
          class="bg-brand-gray border border-brand-border rounded-xl p-6 group hover:border-brand-gold transition-colors duration-300 ltr:text-left rtl:text-right"
        >
          <div class="w-12 h-12 rounded-full bg-brand-silver/15 border border-brand-silver/30 flex items-center justify-center mb-5 group-hover:bg-brand-silver/25 transition-colors">
            <span v-html="v.icon" />
          </div>
          <h3 class="font-serif text-white text-lg mb-2">{{ v.title }}</h3>
          <p class="font-sans text-gray-500 text-sm leading-relaxed">{{ v.description }}</p>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section class="bg-[#060606] py-20 px-4 md:px-8 lg:px-16">
      <div class="text-center mb-14">
        <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-3">{{ t('about.services_tagline') }}</p>
        <h2 class="font-serif text-white text-3xl md:text-4xl">{{ t('about.services_title') }}</h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
        <div
          v-for="s in services"
          :key="s.title"
          class="flex items-start gap-4 bg-brand-gray border border-brand-border rounded-xl p-5 hover:border-brand-silver transition-colors duration-300 ltr:text-left rtl:text-right"
        >
          <div class="w-10 h-10 rounded-lg bg-brand-silver flex items-center justify-center flex-shrink-0">
            <span v-html="s.icon" />
          </div>
          <div>
            <h3 class="font-sans text-white font-semibold text-base">{{ s.title }}</h3>
            <p class="font-sans text-gray-500 text-sm mt-1 leading-relaxed">{{ s.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SHOWROOM INFO + STATS -->
    <section class="bg-brand-black py-20 px-4 md:px-8 lg:px-16">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        <!-- Left: info -->
        <div class="ltr:text-left rtl:text-right">
          <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-3">{{ t('about.showroom_tagline') }}</p>
          <h2 class="font-serif text-white text-3xl md:text-4xl mb-6">{{ t('about.showroom_title') }}</h2>
          <p class="font-sans text-gray-400 text-base leading-relaxed mb-8">{{ t('about.showroom_desc') }}</p>
          <div class="space-y-4 mb-6">
            <div v-for="info in infos" :key="info.label" class="flex items-start gap-3">
              <div class="w-8 h-8 rounded-full bg-brand-gray border border-brand-border flex items-center justify-center flex-shrink-0 mt-0.5">
                <span v-html="info.icon" />
              </div>
              <div>
                <p class="font-sans text-gray-500 text-xs uppercase tracking-wider">{{ info.label }}</p>
                <p class="font-sans text-white text-sm mt-0.5">{{ info.value }}</p>
              </div>
            </div>
          </div>
          <a
            :href="whatsappUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 bg-wa-green text-white font-sans font-medium text-sm px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.112 1.523 5.836L.057 23.855a.5.5 0 00.617.617l5.973-1.462A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.805 9.805 0 01-5.031-1.386l-.357-.212-3.717.91.929-3.618-.234-.375A9.805 9.805 0 012.182 12C2.182 6.568 6.568 2.182 12 2.182S21.818 6.568 21.818 12 17.432 21.818 12 21.818z"/></svg>
            {{ t('about.whatsapp_btn') }}
          </a>
        </div>

        <!-- Right: stats -->
        <div class="grid grid-cols-2 gap-4">
          <div v-for="stat in stats" :key="stat.label" class="bg-brand-gray border border-brand-border rounded-xl p-6 text-center">
            <p class="font-serif text-4xl md:text-5xl font-bold" :class="stat.color">{{ stat.value }}</p>
            <p class="font-sans text-gray-500 text-xs uppercase tracking-wider mt-2">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA BANNER -->
    <section class="bg-gradient-to-r from-brand-silver to-gray-900 py-16 px-4 md:px-8 lg:px-16">
      <div class="max-w-3xl mx-auto text-center">
        <h2 class="font-serif text-white text-3xl md:text-4xl mb-4">
          {{ t('about.cta_title') }}
        </h2>
        <p class="font-sans text-amber-200 text-base mb-8">
          {{ t('about.cta_desc') }}
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <RouterLink
            to="/inventaire"
            class="bg-white text-brand-silver font-sans font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors text-center"
          >
            {{ t('about.cta_view_cars') }}
          </RouterLink>
          <RouterLink
            to="/contact"
            class="bg-transparent border-2 border-white text-white font-sans font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors text-center"
          >
            {{ t('about.cta_contact_us') }}
          </RouterLink>
        </div>
      </div>
    </section>

    <FooterSection />
    <WhatsAppButton />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import NavBar from '../../components/ui/NavBar.vue'
import FooterSection from '../../components/ui/FooterSection.vue'
import WhatsAppButton from '../../components/ui/WhatsAppButton.vue'

const { t } = useI18n()

const whatsappUrl = computed(() => {
  const message = t('whatsapp.message')
  return `https://wa.me/213770312951?text=${encodeURIComponent(message)}`
})

const values = computed(() => [
  {
    title: t('about.value1_title'),
    description: t('about.value1_desc'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8A862" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  },
  {
    title: t('about.value2_title'),
    description: t('about.value2_desc'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8A862" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  },
  {
    title: t('about.value3_title'),
    description: t('about.value3_desc'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8A862" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  },
  {
    title: t('about.value4_title'),
    description: t('about.value4_desc'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8A862" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  },
])

const services = computed(() => [
  {
    title: t('about.service1_title'),
    description: t('about.service1_desc'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.95-1.55l1.57-7.45H6"/></svg>`,
  },
  {
    title: t('about.service2_title'),
    description: t('about.service2_desc'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>`,
  },
  {
    title: t('about.service3_title'),
    description: t('about.service3_desc'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>`,
  },
  {
    title: t('about.service4_title'),
    description: t('about.service4_desc'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
  },
])

const infos = computed(() => [
  {
    label: t('about.info_address_label'),
    value: t('about.info_address_val'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  },
  {
    label: t('about.info_phone_label'),
    value: t('about.info_phone_val'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .98h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>`,
  },
  {
    label: t('about.info_hours_label'),
    value: t('about.info_hours_val'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  },
  {
    label: t('about.info_insta_label'),
    value: '@vipcar213',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  },
])

const stats = computed(() => [
  { value: '31+',  label: t('about.stat1_label'),  color: 'text-brand-gold' },
  { value: '598',  label: t('about.stat2_label'),  color: 'text-white'      },
  { value: '5+',   label: t('about.stat3_label'),  color: 'text-brand-silver'  },
  { value: '100%', label: t('about.stat4_label'),  color: 'text-white'      },
])
</script>
