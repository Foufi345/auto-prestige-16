<template>
  <main class="min-h-screen bg-brand-black flex flex-col">
    <!-- Navbar -->
    <NavBar />

    <!-- Hero Section -->
    <HeroSection />

    <!-- Stats Section -->
    <section class="w-full bg-[#111111] py-16 px-4 md:px-8 lg:px-16" ref="statsSection">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
        <div 
          v-for="(stat, index) in stats" 
          :key="index"
          class="bg-brand-gray border border-brand-border rounded-xl p-6 text-center border-t-2 border-t-brand-red"
        >
          <div class="font-serif text-white text-4xl md:text-5xl font-bold">
            {{ Math.floor(stat.current) }}{{ stat.suffix }}
          </div>
          <div class="font-sans text-gray-500 text-sm mt-2 uppercase tracking-wider">
            {{ t(stat.key) }}
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Cars Section -->
    <section class="bg-brand-black py-16 px-4 md:px-8 lg:px-16">
      <div class="text-center mb-12">
        <p class="font-sans text-brand-red text-xs uppercase tracking-widest mb-3">{{ t('featured.tagline') }}</p>
        <h2 class="font-serif text-white text-3xl md:text-4xl mb-4">{{ t('featured.title') }}</h2>
        <p class="font-sans text-gray-500 text-base">{{ t('featured.subtitle') }}</p>
      </div>

      <div v-if="loadingCars" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        <!-- Skeleton Loading -->
        <div v-for="i in 3" :key="i" class="h-80 bg-[#1A1A1A] animate-pulse rounded-xl"></div>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        <CarCard 
          v-for="car in featuredCars" 
          :key="car.id" 
          :car="car" 
        />
      </div>

      <div class="mt-12 text-center">
        <RouterLink 
          to="/inventaire" 
          class="inline-block border border-brand-silver text-brand-silver font-sans text-sm px-8 py-3 hover:bg-brand-silver hover:text-brand-black transition-all duration-300 rounded"
        >
          {{ t('featured.view_all') }}
        </RouterLink>
      </div>
    </section>

    <!-- Sell Your Car Banner -->
    <section class="bg-gradient-to-r from-brand-silver to-gray-900 py-16 px-4 md:px-8 lg:px-16">
      <div class="max-w-3xl mx-auto text-center">
        <h2 class="font-serif text-white text-3xl md:text-4xl mb-4">{{ t('sell_banner.title') }}</h2>
        <p class="font-sans text-amber-200 text-base mb-8">{{ t('sell_banner.subtitle') }}</p>
        <RouterLink 
          to="/vendre" 
          class="inline-block bg-white text-brand-silver font-sans font-semibold px-8 py-4 hover:bg-gray-100 transition-colors duration-300 rounded"
        >
          {{ t('sell_banner.button') }}
        </RouterLink>
      </div>
    </section>

    <!-- Footer Section -->
    <FooterSection />

    <!-- WhatsApp Floating Button (appears on scroll) -->
    <Transition name="wa-fade">
      <WhatsAppButton v-if="showWhatsApp" />
    </Transition>
  </main>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import gsap from 'gsap'
import NavBar from '../../components/ui/NavBar.vue'
import HeroSection from '../../components/hero/HeroSection.vue'
import WhatsAppButton from '../../components/ui/WhatsAppButton.vue'
import FooterSection from '../../components/ui/FooterSection.vue'
import CarCard from '../../components/ui/CarCard.vue'
import { supabase } from '../../lib/supabase.js'

const { t } = useI18n()

// Stats Data
const statsSection = ref(null)
const stats = reactive([
  { target: 31, current: 0, suffix: '+', key: 'stats.cars' },
  { target: 598, current: 0, suffix: '', key: 'stats.clients' },
  { target: 5, current: 0, suffix: '+', key: 'stats.experience' },
  { target: 100, current: 0, suffix: '%', key: 'stats.trust' }
])

let observer = null

// Show WhatsApp button only after scrolling past the hero section
const scrollY = ref(0)
const heroHeight = ref(typeof window !== 'undefined' ? window.innerHeight : 600)
const showWhatsApp = computed(() => scrollY.value > (heroHeight.value ? heroHeight.value * 0.65 : 450))

const onScroll = () => {
  scrollY.value = window.scrollY
}

// Supabase Cars
const featuredCars = ref([])
const loadingCars = ref(true)

const fetchFeaturedCars = async () => {
  try {
    const { data, error } = await supabase
      .from('cars')
      .select('*')
      .eq('featured', true)
      .eq('status', 'available')
      .limit(3)

    if (error) throw error
    featuredCars.value = data || []
  } catch (error) {
    console.error('Error fetching featured cars:', error)
  } finally {
    loadingCars.value = false
  }
}

const fetchAvailableCarsCount = async () => {
  try {
    const { count, error } = await supabase
      .from('cars')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'available')
      
    if (!error && count !== null) {
      stats[0].target = count
      stats[0].suffix = '+' 
    }
  } catch (error) {
    console.error('Error fetching car count:', error)
  }
}

onMounted(async () => {
  fetchFeaturedCars()
  await fetchAvailableCarsCount()

  observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      stats.forEach(stat => {
        gsap.to(stat, {
          current: stat.target,
          duration: 2,
          ease: 'power3.out'
        })
      })
      observer.disconnect()
    }
  }, { threshold: 0.5 })

  if (statsSection.value) {
    observer.observe(statsSection.value)
  }

  if (typeof window !== 'undefined') {
    heroHeight.value = window.innerHeight
    scrollY.value = window.scrollY
    window.addEventListener('scroll', onScroll, { passive: true })
  }
})

onUnmounted(() => {
  if (observer) observer.disconnect()
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', onScroll)
  }
})
</script>

<style scoped>
.wa-fade-enter-active,
.wa-fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.wa-fade-enter-from,
.wa-fade-leave-to {
  opacity: 0;
  transform: translateY(16px) scale(0.9);
}
</style>
