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
