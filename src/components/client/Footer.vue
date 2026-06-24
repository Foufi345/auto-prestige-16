<template>
  <footer class="bg-brand-black border-t border-brand-border">
    <div class="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

        <!-- Col 1: Brand -->
        <div class="ltr:text-left rtl:text-right">
          <p class="font-serif text-lg text-white mb-4">
            AUTO <span class="text-brand-red">OUEST</span> PLUS 13
          </p>
          <p class="font-sans text-gray-500 text-sm leading-relaxed whitespace-pre-line">
            {{ t('footer.tagline') }}
          </p>
          <div class="mt-6 space-y-2">
            <p class="font-sans text-gray-500 text-sm">{{ t('footer.address') }}</p>
            <p class="font-sans text-gray-500 text-sm">{{ t('footer.phone') }}</p>
            <p class="font-sans text-gray-500 text-sm">{{ t('footer.hours') }}</p>
          </div>
        </div>

        <!-- Col 2: Navigation -->
        <div class="ltr:text-left rtl:text-right">
          <h4 class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-5">{{ t('footer.navigation') }}</h4>
          <ul class="space-y-3">
            <li v-for="link in footerLinks" :key="link.to">
              <RouterLink :to="link.to" class="font-sans text-gray-500 text-sm hover:text-brand-gold transition-colors">
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Col 3: Contact -->
        <div class="ltr:text-left rtl:text-right">
          <h4 class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-5">{{ t('footer.join_us') }}</h4>
          <a
            href="https://wa.me/213780821358"
            target="_blank"
            class="inline-flex items-center gap-2 bg-wa-green text-white font-sans text-sm px-5 py-3 rounded hover:bg-green-600 transition-colors mb-4"
          >
            WhatsApp
          </a>
          <p class="font-sans text-gray-600 text-xs mt-4">
            Instagram · Facebook<br/>
            @autoouestplus13
          </p>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="border-t border-brand-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="font-sans text-gray-600 text-xs ltr:text-left rtl:text-right">
          {{ t('footer.rights', { year: new Date().getFullYear(), author: '' }) }}
          <a
            href="https://miss-yahiaoui-portfolio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-brand-gold transition-colors font-medium"
          >miss yahiaoui</a>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const footerLinks = computed(() => [
  { to: '/', label: t('nav.home') },
  { to: '/inventaire', label: t('nav.inventory') },
  { to: '/vendre', label: t('nav.sell') },
  { to: '/a-propos', label: t('nav.about') },
  { to: '/contact', label: t('nav.contact') },
])
</script>
