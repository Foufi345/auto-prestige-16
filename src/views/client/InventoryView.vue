<template>
  <main class="min-h-screen bg-brand-black flex flex-col">
    <!-- Navbar -->
    <NavBar />

    <!-- Page header section -->
    <section class="bg-[#0A0A0A] pt-32 pb-8 px-4 md:px-8 lg:px-16">
      <div class="max-w-7xl mx-auto ltr:text-left rtl:text-right">
        <div class="font-sans text-xs text-gray-600 mb-2">
          {{ t('inventory.breadcrumb_home') }} &rsaquo; <span class="text-brand-gold">{{ t('inventory.breadcrumb_cars') }}</span>
        </div>
        <h1 class="font-serif text-white text-3xl md:text-4xl mt-2 mb-1">{{ t('inventory.heading') }}</h1>
        <div class="inline-block font-sans text-brand-silver text-xs bg-brand-silver/10 border border-brand-silver/30 px-3 py-1 mt-2">
          {{ t('inventory.available_count', { count: filteredCars.length }) }}
        </div>
      </div>
    </section>

    <section class="flex-grow px-4 md:px-8 lg:px-16 pb-16">
      <div class="max-w-7xl mx-auto">
        <!-- Filter panel -->
        <div class="bg-brand-gray border border-brand-border rounded-xl p-6 mb-8 ltr:text-left rtl:text-right">
          <div class="flex items-center gap-2 mb-5">
            <svg class="w-4 h-4 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
            </svg>
            <span class="font-sans text-brand-gold text-xs uppercase tracking-widest">{{ t('inventory.filter_title') }}</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <!-- MARQUE -->
            <div>
              <label class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-1.5 block">{{ t('inventory.label_make') }}</label>
              <select v-model="filters.make" class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-3 py-2.5 rounded focus:outline-none focus:border-brand-gold transition-colors">
                <option value="">{{ t('inventory.option_all_makes') }}</option>
                <option v-for="make in availableMakes" :key="make" :value="make">{{ make }}</option>
              </select>
            </div>
            
            <!-- MODÈLE -->
            <div>
              <label class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-1.5 block">{{ t('inventory.label_model') }}</label>
              <select v-model="filters.model" :disabled="!filters.make" class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-3 py-2.5 rounded focus:outline-none focus:border-brand-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                <option value="">{{ t('inventory.option_all_models') }}</option>
                <option v-for="model in availableModels" :key="model" :value="model">{{ model }}</option>
              </select>
            </div>

            <!-- CARBURANT -->
            <div>
              <label class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-1.5 block">{{ t('inventory.label_fuel') }}</label>
              <select v-model="filters.fuelType" class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-3 py-2.5 rounded focus:outline-none focus:border-brand-gold transition-colors">
                <option value="">{{ t('inventory.option_all_fuels') }}</option>
                <option value="Essence">{{ t('inventory.fuel_essence') }}</option>
                <option value="Diesel">{{ t('inventory.fuel_diesel') }}</option>
                <option value="Hybride">{{ t('inventory.fuel_hybride') }}</option>
                <option value="Électrique">{{ t('inventory.fuel_electrique') }}</option>
              </select>
            </div>

            <!-- ANNÉE DE -->
            <div>
              <label class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-1.5 block">{{ t('inventory.label_year_from') }}</label>
              <input v-model.number="filters.yearMin" type="number" placeholder="Ex: 2018" class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-3 py-2.5 rounded focus:outline-none focus:border-brand-gold transition-colors" />
            </div>

            <!-- ANNÉE À -->
            <div>
              <label class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-1.5 block">{{ t('inventory.label_year_to') }}</label>
              <input v-model.number="filters.yearMax" type="number" placeholder="Ex: 2026" class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-3 py-2.5 rounded focus:outline-none focus:border-brand-gold transition-colors" />
            </div>

            <!-- CARROSSERIE -->
            <div>
              <label class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-1.5 block">{{ t('inventory.label_body') }}</label>
              <select v-model="filters.bodyType" class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-3 py-2.5 rounded focus:outline-none focus:border-brand-gold transition-colors">
                <option value="">{{ t('inventory.option_all_bodies') }}</option>
                <option>Citadine</option><option>Compacte</option>
                <option>Berline</option><option>SUV / Crossover</option><option>Break</option><option>Coupé</option>
                <option>Cabriolet</option>
                <option>Monospace / Famille</option>
                <option>Pick-up</option><option>Utilitaire</option>
              </select>
            </div>

            <!-- BOÎTE DE VITESSES -->
            <div>
              <label class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-1.5 block">{{ t('inventory.label_transmission') }}</label>
              <select v-model="filters.transmission" class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-3 py-2.5 rounded focus:outline-none focus:border-brand-gold transition-colors">
                <option value="">{{ t('inventory.option_all_transmissions') }}</option>
                <option value="Automatique">{{ t('inventory.transmission_auto') }}</option>
                <option value="Manuelle">{{ t('inventory.transmission_manual') }}</option>
              </select>
            </div>

            <!-- BUDGET MIN -->
            <div>
              <label class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-1.5 block">{{ t('inventory.label_price_min') }}</label>
              <input v-model.number="filters.priceMin" type="number" placeholder="Ex: 2000000" class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-3 py-2.5 rounded focus:outline-none focus:border-brand-gold transition-colors" />
            </div>

            <!-- BUDGET MAX -->
            <div>
              <label class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-1.5 block">{{ t('inventory.label_price_max') }}</label>
              <input v-model.number="filters.priceMax" type="number" placeholder="Ex: 8000000" class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-3 py-2.5 rounded focus:outline-none focus:border-brand-gold transition-colors" />
            </div>
          </div>

          <div class="flex items-center justify-between pt-4 mt-4 border-t border-brand-border">
            <span class="font-sans text-gray-500 text-sm">{{ t('inventory.found_count', { count: filteredCars.length }) }}</span>
            <button @click="resetFilters" class="font-sans text-brand-silver text-sm hover:text-gray-400 transition-colors">&times; {{ t('inventory.reset') }}</button>
          </div>
        </div>

        <!-- Sort Bar -->
        <div class="flex justify-end mb-6">
          <select v-model="sortBy" class="bg-brand-gray border border-brand-border text-white font-sans text-sm px-3 py-2 rounded focus:outline-none focus:border-brand-gold transition-colors">
            <option value="recent">{{ t('inventory.sort_recent') }}</option>
            <option value="price_asc">{{ t('inventory.sort_price_asc') }}</option>
            <option value="price_desc">{{ t('inventory.sort_price_desc') }}</option>
          </select>
        </div>

        <!-- Car Grid -->
        <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="i in 6" :key="i" class="animate-pulse bg-brand-gray rounded-xl h-64"></div>
        </div>
        
        <div v-else-if="filteredCars.length === 0" class="text-center py-20 bg-brand-gray border border-brand-border rounded-xl">
          <p class="font-sans text-gray-400 mb-4">{{ t('inventory.no_results') }}</p>
          <button @click="resetFilters" class="bg-brand-silver text-brand-black font-sans text-sm px-6 py-2 hover:bg-gray-400 transition-colors rounded">
            {{ t('inventory.reset_filters') }}
          </button>
        </div>

        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <CarCard v-for="car in displayedCars" :key="car.id" :car="car" />
        </div>

        <!-- Load More -->
        <div v-if="!loading && hasMore" class="mt-12 text-center">
          <button @click="loadMore" class="border border-brand-gold text-brand-gold font-sans font-medium text-sm px-8 py-3 hover:bg-brand-gold hover:text-black transition-colors rounded">
            {{ t('inventory.load_more') }}
          </button>
        </div>
      </div>
    </section>

    <!-- Footer Section -->
    <FooterSection />

    <!-- WhatsApp Floating Button -->
    <WhatsAppButton />
  </main>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import NavBar from '../../components/ui/NavBar.vue'
import CarCard from '../../components/ui/CarCard.vue'
import WhatsAppButton from '../../components/ui/WhatsAppButton.vue'
import FooterSection from '../../components/ui/FooterSection.vue'
import { supabase } from '../../lib/supabase.js'

const { t } = useI18n()

const allCars = ref([])
const loading = ref(true)
const sortBy = ref('recent')
const displayLimit = ref(6)

const filters = ref({ 
  make: '', 
  model: '', 
  fuelType: '', 
  yearMin: null, 
  yearMax: null, 
  bodyType: '',
  priceMin: null,
  priceMax: null,
  transmission: ''
})

const availableMakes = computed(() =>
  [...new Set(allCars.value.map(c => c.make))].sort()
)

const availableModels = computed(() => {
  if (!filters.value.make) return []
  return [...new Set(allCars.value.filter(c => c.make === filters.value.make).map(c => c.model))].sort()
})

// When make changes, reset model
watch(() => filters.value.make, () => { filters.value.model = '' })

const filteredCars = computed(() => {
  return allCars.value.filter(car => {
    const f = filters.value
    if (f.make && car.make !== f.make) return false
    if (f.model && car.model !== f.model) return false
    if (f.fuelType && car.fuel_type !== f.fuelType) return false
    if (f.yearMin && car.year < f.yearMin) return false
    if (f.yearMax && car.year > f.yearMax) return false
    if (f.bodyType && car.body_type !== f.bodyType) return false
    if (f.priceMin && car.price < f.priceMin) return false
    if (f.priceMax && car.price > f.priceMax) return false
    if (f.transmission && car.transmission !== f.transmission) return false
    return true
  })
})

const sortedCars = computed(() => {
  const cars = [...filteredCars.value]
  if (sortBy.value === 'price_asc') {
    return cars.sort((a, b) => (a.price || 0) - (b.price || 0))
  } else if (sortBy.value === 'price_desc') {
    return cars.sort((a, b) => (b.price || 0) - (a.price || 0))
  }
  return cars
})

const displayedCars = computed(() => {
  return sortedCars.value.slice(0, displayLimit.value)
})

const hasMore = computed(() => {
  return displayLimit.value < sortedCars.value.length
})

function loadMore() {
  displayLimit.value += 6
}

watch(sortedCars, () => {
  displayLimit.value = 6
})

function resetFilters() {
  filters.value = { make: '', model: '', fuelType: '', yearMin: null, yearMax: null, bodyType: '', priceMin: null, priceMax: null, transmission: '' }
  sortBy.value = 'recent'
  displayLimit.value = 6
}

onMounted(async () => {
  try {
    const { data, error } = await supabase
      .from('cars')
      .select('id, make, model, year, price, mileage, fuel_type, transmission, body_type, condition, status, images, featured')
      .eq('status', 'available')
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false })
      
    if (error) throw error
    allCars.value = data || []
  } catch (error) {
    console.error('Error fetching cars:', error)
  } finally {
    loading.value = false
  }
})
</script>
