<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="scrolled
      ? 'bg-brand-black/95 backdrop-blur-md border-b border-brand-border/80 shadow-lg shadow-black/50'
      : 'bg-transparent'"
  >
    <div class="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 flex items-center justify-between h-16 md:h-20">

      <!-- LOGO -->
      <RouterLink to="/" class="flex-shrink-0 flex items-center py-2" aria-label="RAIS CARS Accueil">
        <img src="/rais-cars-logo.png" alt="RAIS CARS Logo" class="h-10 md:h-12 lg:h-14 w-auto object-contain drop-shadow-[0_2px_12px_rgba(225,6,19,0.2)] hover:scale-105 transition-transform duration-300">
      </RouterLink>

      <!-- DESKTOP NAV -->
      <div class="hidden md:flex items-center gap-8">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="font-sans text-sm tracking-wide transition-colors duration-200 py-1 relative"
          :class="$route.path === link.to ? 'text-white font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-brand-red' : 'text-brand-silver hover:text-white'"
        >
          {{ link.label }}
        </RouterLink>

        <!-- Language Switcher Dropdown -->
        <div class="relative" ref="dropdownRef">
          <button
            @click="dropdownOpen = !dropdownOpen"
            class="flex items-center gap-1.5 font-sans text-sm text-brand-silver hover:text-white transition-colors duration-200 focus:outline-none"
            aria-label="Toggle language menu"
          >
            <!-- Globe Icon -->
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-.778.099-1.533.284-2.253m0 0A17.919 17.919 0 0012 12.75c3.162 0 6.133.815 8.716 2.247m0 0c.185-.72.284-1.475.284-2.253a8.959 8.959 0 00-.284-2.253"></path>
            </svg>
            <span class="uppercase font-semibold text-xs tracking-wider">{{ currentLocaleLabel }}</span>
            <svg class="w-3.5 h-3.5 transition-transform duration-200" :class="{ 'rotate-180': dropdownOpen }" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5"></path>
            </svg>
          </button>

          <!-- Dropdown Options -->
          <Transition
            enter-active-class="transition ease-out duration-100"
            enter-from-class="transform opacity-0 scale-95"
            enter-to-class="transform opacity-100 scale-100"
            leave-active-class="transition ease-in duration-75"
            leave-from-class="transform opacity-100 scale-100"
            leave-to-class="transform opacity-0 scale-95"
          >
            <div
              v-if="dropdownOpen"
              class="absolute right-0 mt-2.5 w-36 rounded-lg bg-brand-gray border border-brand-border py-1.5 shadow-2xl z-50 ltr:right-0 ltr:left-auto rtl:left-0 rtl:right-auto"
            >
              <button
                v-for="lang in availableLanguages"
                :key="lang.code"
                @click="changeLanguage(lang.code)"
                class="w-full px-4 py-2.5 text-xs text-brand-silver hover:text-white hover:bg-brand-black/60 transition-colors font-sans flex items-center justify-between ltr:text-left rtl:text-right"
                :class="{ 'text-brand-red font-bold bg-brand-black/30': locale === lang.code }"
              >
                <span>{{ lang.name }}</span>
                <span v-if="locale === lang.code" class="text-brand-red font-bold">✓</span>
              </button>
            </div>
          </Transition>
        </div>

        <RouterLink
          to="/vendre"
          class="font-sans text-sm font-semibold bg-brand-red text-white px-5 py-2.5 rounded-lg hover:bg-brand-red-hover shadow-md hover:shadow-brand-red transition-all duration-200"
        >
          {{ t('nav.sell') }}
        </RouterLink>
      </div>

      <!-- MOBILE HAMBURGER -->
      <button
        class="md:hidden flex flex-col gap-1.5 p-2"
        @click="mobileOpen = !mobileOpen"
        aria-label="Ouvrir le menu"
      >
        <span
          class="block w-6 h-0.5 bg-white transition-all duration-300"
          :class="mobileOpen ? 'rotate-45 translate-y-2' : ''"
        />
        <span
          class="block w-6 h-0.5 bg-white transition-all duration-300"
          :class="mobileOpen ? 'opacity-0' : ''"
        />
        <span
          class="block w-6 h-0.5 bg-white transition-all duration-300"
          :class="mobileOpen ? '-rotate-45 -translate-y-2' : ''"
        />
      </button>
    </div>

    <!-- MOBILE DROPDOWN MENU -->
    <Transition name="slide">
      <div v-if="mobileOpen" class="md:hidden bg-brand-black/98 backdrop-blur-md border-t border-brand-border">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="block font-sans text-base py-3 px-6 border-b border-brand-border transition-colors ltr:text-left rtl:text-right"
          :class="$route.path === link.to ? 'text-brand-red font-semibold bg-brand-gray/40 border-l-4 border-l-brand-red' : 'text-white hover:text-brand-red hover:bg-brand-gray/30'"
          @click="mobileOpen = false"
        >
          {{ link.label }}
        </RouterLink>

        <!-- Mobile Language Selector Row -->
        <div class="flex items-center justify-between py-4 px-6 border-b border-brand-border">
          <span class="font-sans text-sm text-brand-silver flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-.778.099-1.533.284-2.253m0 0A17.919 17.919 0 0012 12.75c3.162 0 6.133.815 8.716 2.247m0 0c.185-.72.284-1.475.284-2.253a8.959 8.959 0 00-.284-2.253"></path>
            </svg>
            {{ t('nav.select_language') }}
          </span>
          <div class="flex gap-2">
            <button
              v-for="lang in availableLanguages"
              :key="lang.code"
              @click="changeLanguage(lang.code)"
              class="font-sans text-xs px-2.5 py-1.5 border rounded transition-all duration-200"
              :class="locale === lang.code
                ? 'bg-brand-red text-white border-brand-red font-bold shadow-md'
                : 'text-brand-silver border-brand-border hover:text-white hover:border-brand-steel bg-brand-gray'"
            >
              {{ lang.shortName }}
            </button>
          </div>
        </div>

        <div class="p-4">
          <RouterLink
            to="/vendre"
            class="block font-sans text-base font-semibold bg-brand-red text-white text-center py-3 px-6 rounded-lg hover:bg-brand-red-hover shadow-md transition-colors"
            @click="mobileOpen = false"
          >
            {{ t('nav.sell') }}
          </RouterLink>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const { t, locale } = useI18n()

const mobileOpen = ref(false)
const scrolled = ref(false)
const dropdownOpen = ref(false)
const dropdownRef = ref(null)

const availableLanguages = [
  { code: 'fr', name: 'Français', shortName: 'FR' },
  { code: 'en', name: 'English', shortName: 'EN' },
  { code: 'ar', name: 'العربية', shortName: 'AR' }
]

const currentLocaleLabel = computed(() => {
  const found = availableLanguages.find(l => l.code === locale.value)
  return found ? found.shortName : locale.value
})

const navLinks = computed(() => [
  { to: '/', label: t('nav.home') },
  { to: '/inventaire', label: t('nav.inventory') },
  { to: '/a-propos', label: t('nav.about') },
  { to: '/contact', label: t('nav.contact') },
])

function handleScroll() {
  scrolled.value = window.scrollY > 50
}

function changeLanguage(langCode) {
  locale.value = langCode
  dropdownOpen.value = false
}

function handleClickOutside(event) {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    dropdownOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease-out;
  max-height: 400px;
  overflow: hidden;
}

.slide-enter-from,
.slide-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>
