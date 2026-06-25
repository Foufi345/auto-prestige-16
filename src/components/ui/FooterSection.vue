<template>
  <footer class="bg-brand-black border-t border-brand-border">
    <div class="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16">
      
      <!-- ─── MAP SECTION ─── -->
      <div class="mb-20 relative group">
        <!-- Glowing shadow effect behind the card -->
        <div class="absolute -inset-1 bg-gradient-to-r from-brand-red to-brand-gold rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-500"></div>
        
        <!-- Main Card -->
        <div class="relative bg-[#0a0a0a] border border-brand-border rounded-2xl p-6 md:p-10 flex flex-col items-center">
          
          <h3 class="font-serif text-2xl md:text-3xl text-white mb-3 text-center">{{ t('footer.map_title') }}</h3>
          <p class="font-sans text-gray-400 text-sm md:text-base mb-8 text-center max-w-2xl">{{ t('footer.map_subtitle') }}</p>
          
          <!-- 3D Wrapper for Map -->
          <div class="w-full h-64 md:h-[400px] rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.7)] border border-brand-border transform transition-all duration-500 hover:scale-[1.01] hover:shadow-[0_20px_50px_rgba(192,22,42,0.15)] bg-[#1a1a1a]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3272.46665368439!2d-1.328281589132912!3d34.89473697266443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd78c9c6303d6487%3A0x8a51c4c51706b7db!2sAuto%20Moto%20Ouest%20Plus!5e0!3m2!1sen!2sdz!4v1782314904498!5m2!1sen!2sdz" 
              class="w-full h-full opacity-80 hover:opacity-100 grayscale-[40%] hover:grayscale-0 transition-all duration-700" 
              style="border:0;" 
              allowfullscreen="" 
              loading="lazy" 
              referrerpolicy="strict-origin-when-cross-origin">
            </iframe>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

        <!-- Col 1: Brand -->
        <div class="text-center md:ltr:text-left md:rtl:text-right">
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
        <div class="text-center md:ltr:text-left md:rtl:text-right">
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
        <div class="text-center md:ltr:text-left md:rtl:text-right">
          <h4 class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-5">{{ t('footer.join_us') }}</h4>
          <a
            href="https://wa.me/213770312951"
            target="_blank"
            class="inline-flex items-center gap-2 bg-wa-green text-white font-sans text-sm px-5 py-3 rounded hover:bg-green-600 transition-colors mb-4"
          >
            WhatsApp
          </a>
          <div class="flex items-center justify-center md:justify-start gap-4 mt-4">
            <a href="https://www.instagram.com/autoouestplus13/" target="_blank" class="text-gray-500 hover:text-brand-gold transition-colors">
              <span class="sr-only">Instagram</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://www.facebook.com/profile.php?id=61590783027694" target="_blank" class="text-gray-500 hover:text-brand-gold transition-colors">
              <span class="sr-only">Facebook</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="https://www.tiktok.com/@auto.ouest.plus13" target="_blank" class="text-gray-500 hover:text-brand-gold transition-colors">
              <span class="sr-only">TikTok</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.22-1.15 4.34-2.88 5.75-1.74 1.4-4.14 1.95-6.27 1.44-2.13-.48-3.95-1.93-4.88-3.91-.94-2-1.02-4.41-.21-6.49.8-2.07 2.53-3.71 4.64-4.38 1.17-.37 2.42-.45 3.63-.23v4.06c-1.39-.24-2.87.05-3.97.98-1.09.91-1.62 2.43-1.32 3.84.3 1.42 1.5 2.59 2.9 2.93 1.4.34 2.93-.08 3.89-1.12.96-1.03 1.34-2.5 1.25-3.92V.02z"/></svg>
            </a>
          </div>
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
