<template>
  <AdminLayout>
    <template #title>
      <span class="font-sans text-white font-medium text-base">Véhicules</span>
    </template>

    <!-- Page header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-1">GESTION</p>
        <h1 class="font-serif text-white text-2xl">Nos véhicules</h1>
      </div>
      <RouterLink
        to="/admino139/voitures/nouveau"
        class="inline-flex items-center gap-2 bg-brand-silver text-brand-black font-sans text-sm px-5 py-2.5 rounded-lg hover:bg-gray-400 transition-colors flex-shrink-0"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" stroke-width="2.5"
          stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5"  y1="12" x2="19" y2="12"/>
        </svg>
        Ajouter un véhicule
      </RouterLink>
    </div>

    <!-- Filters -->
    <div class="flex flex-col sm:flex-row gap-3 mb-6 flex-wrap">
      <!-- Search -->
      <div class="relative flex-1 min-w-0 max-w-xs">
        <svg class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          v-model="search"
          type="text"
          placeholder="Rechercher (marque, modèle, année)..."
          class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm pl-9 pr-4 py-2.5 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
        />
      </div>
      <!-- Status pills -->
      <div class="flex gap-2 flex-wrap">
        <button
          v-for="f in statusFilters" :key="f.value"
          @click="statusFilter = f.value"
          class="font-sans text-xs px-3 py-2 rounded-lg transition-colors border"
          :class="statusFilter === f.value
            ? 'bg-brand-silver text-brand-black border-brand-silver'
            : 'bg-brand-gray border-brand-border text-gray-400 hover:text-white hover:border-gray-500'"
        >
          {{ f.label }}
        </button>
      </div>
    </div>

    <!-- Loading skeletons -->
    <div v-if="loading" class="space-y-3">
      <div v-for="i in 5" :key="i"
        class="bg-brand-gray border border-brand-border rounded-xl h-20 animate-pulse" />
    </div>

    <!-- Empty state -->
    <div
      v-else-if="filteredCars.length === 0"
      class="bg-brand-gray border border-brand-border rounded-xl p-16 text-center"
    >
      <svg class="mx-auto mb-4 text-gray-700"
        xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="1.5"
        stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h1l3-4h8l3 4h1a2 2 0 012 2v6a2 2 0 01-2 2h-2"/>
        <circle cx="7.5" cy="17" r="1.5"/>
        <circle cx="16.5" cy="17" r="1.5"/>
      </svg>
      <p class="font-sans text-gray-500 text-sm mb-2">Aucun véhicule trouvé.</p>
      <button
        @click="search = ''; statusFilter = ''"
        class="font-sans text-brand-gold text-xs hover:text-yellow-300 underline"
      >
        Réinitialiser les filtres
      </button>
    </div>

    <!-- Car list -->
    <div v-else class="space-y-3">
      <div
        v-for="car in filteredCars" :key="car.id"
        class="bg-brand-gray border border-brand-border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-gray-600 transition-colors"
      >
        <!-- Thumbnail -->
        <div class="w-full sm:w-20 h-28 sm:h-14 rounded-lg bg-brand-input flex-shrink-0 overflow-hidden flex items-center justify-center">
          <img
            v-if="car.images && car.images.length > 0"
            :src="thumbUrl(car.images[0])"
            :alt="car.make + ' ' + car.model"
            class="w-full h-full object-cover"
          />
          <svg v-else class="text-gray-700"
            xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="1.5"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h1l3-4h8l3 4h1a2 2 0 012 2v6a2 2 0 01-2 2h-2"/>
            <circle cx="7.5" cy="17" r="1.5"/>
            <circle cx="16.5" cy="17" r="1.5"/>
          </svg>
        </div>

        <!-- Info -->
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-0.5 flex-wrap">
            <span class="font-sans text-brand-gold text-xs uppercase tracking-wider">{{ car.make }}</span>
            <span v-if="car.featured"
              class="font-sans text-xs bg-brand-gold/20 text-brand-gold border border-brand-gold/40 px-1.5 py-0.5 rounded">
              En vedette
            </span>
          </div>
          <p class="font-sans text-white font-medium text-sm">{{ car.model }} {{ car.year }}</p>
          <div class="flex flex-wrap gap-3 mt-1">
            <span class="font-sans text-brand-silver text-xs font-semibold">
              {{ car.price ? fmt(car.price) + ' DZD' : 'Prix non défini' }}
            </span>
            <span v-if="car.mileage != null" class="font-sans text-gray-500 text-xs">
              {{ fmt(car.mileage) }} km
            </span>
            <span v-if="car.fuel_type" class="font-sans text-gray-500 text-xs">{{ car.fuel_type }}</span>
          </div>
        </div>

        <!-- Status + actions -->
        <div class="flex items-center gap-2 flex-shrink-0 flex-wrap">

          <!-- Status badge -->
          <span
            class="font-sans text-xs px-2.5 py-1 rounded-full border"
            :class="{
              'bg-green-900/30  text-green-400  border-green-800/50':  car.status === 'available',
              'bg-amber-900/30    text-gray-400    border-amber-800/50':    car.status === 'sold',
              'bg-yellow-900/30 text-yellow-400 border-yellow-800/50': car.status === 'reserved',
              'bg-blue-900/30   text-blue-400   border-blue-800/50':   car.status === 'preparation',
            }"
          >
            {{ { available: 'Disponible', sold: 'Vendu', reserved: 'Réservé', preparation: 'En préparation' }[car.status] || car.status }}
          </span>

          <!-- PUBLIER button — only on preparation cars -->
          <button
            v-if="car.status === 'preparation'"
            @click="publishCar(car)"
            class="font-sans text-xs px-3 py-1.5 rounded-lg border transition-colors bg-blue-900/20 border-blue-700/50 text-blue-400 hover:bg-blue-900/60"
          >
            Mettre en vente
          </button>

          <!-- VENDRE button — only on available or reserved cars -->
          <button
            v-if="car.status === 'available' || car.status === 'reserved'"
            @click="openSaleModal(car)"
            class="inline-flex items-center gap-1 font-sans text-xs px-3 py-1.5 rounded-lg border transition-colors"
            :class="car.status === 'reserved'
              ? 'bg-brand-silver/20 border-brand-silver/60 text-brand-silver hover:bg-brand-silver hover:text-brand-black'
              : 'bg-green-900/20 border-green-700/50 text-green-400 hover:bg-green-900/60'"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" stroke-width="2.5"
              stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="1" x2="12" y2="23"/>
              <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
            </svg>
            Vendre
          </button>

          <!-- RÉSERVER / ANNULER RÉSERVATION button — only on available or reserved -->
          <button
            v-if="car.status === 'available' || car.status === 'reserved'"
            @click="toggleReserve(car)"
            :disabled="togglingReserve === car.id"
            class="font-sans text-xs px-3 py-1.5 rounded-lg border transition-colors disabled:opacity-40"
            :class="car.status === 'reserved'
              ? 'bg-yellow-900/20 border-yellow-700/50 text-yellow-400 hover:bg-yellow-900/60'
              : 'bg-brand-input border-brand-border text-gray-500 hover:text-white hover:border-gray-500'"
          >
            {{ car.status === 'reserved' ? 'Annuler résa' : 'Réserver' }}
          </button>

          <!-- Featured toggle -->
          <button
            @click="toggleFeatured(car)"
            class="p-2 rounded-lg transition-colors"
            :class="car.featured
              ? 'text-brand-gold hover:bg-brand-gold/20'
              : 'text-gray-600 hover:text-gray-400 hover:bg-brand-input'"
            title="Vedette"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
              :fill="car.featured ? '#C9A84C' : 'none'"
              stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          </button>

          <!-- Edit -->
          <RouterLink
            :to="`/admino139/voitures/${car.id}/modifier`"
            class="p-2 text-gray-400 hover:text-brand-gold hover:bg-brand-input rounded-lg transition-colors"
            title="Modifier"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </RouterLink>

          <!-- Delete -->
          <button
            @click="deleteTarget = car"
            class="p-2 text-gray-400 hover:text-gray-400 hover:bg-amber-900/20 rounded-lg transition-colors"
            title="Supprimer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
              <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Row count -->
    <p v-if="!loading && filteredCars.length > 0"
      class="font-sans text-gray-600 text-xs mt-4 text-right">
      {{ filteredCars.length }} véhicule(s) affiché(s)
    </p>

    <!-- SALE MODAL -->
    <SaleModal
      v-model="showSaleModal"
      :car="saleTargetCar"
      @sale-recorded="onSaleRecorded"
    />

    <!-- DELETE MODAL -->
    <Teleport to="body">
      <div
        v-if="deleteTarget"
        class="fixed inset-0 z-50 bg-black/75 flex items-center justify-center px-4"
        @click.self="deleteTarget = null"
      >
        <div class="bg-brand-gray border border-brand-border rounded-2xl p-6 w-full max-w-sm shadow-2xl">
          <div class="w-12 h-12 rounded-full bg-amber-900/30 border border-amber-800/50 flex items-center justify-center mb-4 mx-auto">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
              fill="none" stroke="#C8A862" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
            </svg>
          </div>
          <h3 class="font-serif text-white text-lg mb-2 text-center">Supprimer ce véhicule ?</h3>
          <p class="font-sans text-gray-500 text-sm mb-6 text-center">
            <span class="text-white font-medium">
              {{ deleteTarget.make }} {{ deleteTarget.model }} {{ deleteTarget.year }}
            </span>
            sera supprimé définitivement.
          </p>
          <div class="flex gap-3">
            <button
              @click="deleteTarget = null"
              class="flex-1 border border-brand-border text-gray-400 font-sans text-sm py-2.5 rounded-lg hover:text-white hover:border-gray-500 transition-colors"
            >
              Annuler
            </button>
            <button
              @click="executeDelete"
              :disabled="deleting"
              class="flex-1 bg-brand-silver text-brand-black font-sans text-sm py-2.5 rounded-lg hover:bg-gray-400 transition-colors disabled:opacity-50"
            >
              {{ deleting ? 'Suppression...' : 'Supprimer' }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>

  </AdminLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import AdminLayout from '../../components/admin/AdminLayout.vue'
import SaleModal from '../../components/admin/SaleModal.vue'
import { supabase } from '../../lib/supabase.js'

const CLOUD = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME

const allCars      = ref([])
const loading      = ref(true)
const deleting     = ref(false)
const search       = ref('')
const statusFilter = ref('')
const deleteTarget = ref(null)

// Sale modal state
const showSaleModal   = ref(false)
const saleTargetCar   = ref(null)   // the car being sold

// Reserve / unreserve in-progress tracking
const togglingReserve = ref(null)   // car id currently being toggled

const statusFilters = [
  { label: 'Tous',           value: ''           },
  { label: 'En préparation', value: 'preparation'},
  { label: 'Disponible',     value: 'available'  },
  { label: 'Réservé',        value: 'reserved'   },
  { label: 'Vendu',          value: 'sold'       },
]

const filteredCars = computed(() =>
  allCars.value.filter(car => {
    const q = search.value.toLowerCase()
    const matchQ = !q || `${car.make} ${car.model} ${car.year}`.toLowerCase().includes(q)
    const matchS = !statusFilter.value || car.status === statusFilter.value
    return matchQ && matchS
  })
)

onMounted(async () => {
  const { data } = await supabase
    .from('cars')
    .select('id, make, model, year, price, mileage, fuel_type, status, featured, images')
    .order('created_at', { ascending: false })
  allCars.value = data || []
  loading.value = false
})

async function toggleFeatured(car) {
  await supabase.from('cars').update({ featured: !car.featured }).eq('id', car.id)
  car.featured = !car.featured
}

async function executeDelete() {
  if (!deleteTarget.value) return
  deleting.value = true
  await supabase.from('cars').delete().eq('id', deleteTarget.value.id)
  allCars.value  = allCars.value.filter(c => c.id !== deleteTarget.value.id)
  deleteTarget.value = null
  deleting.value = false
}

// Open the sale modal for a specific car
function openSaleModal(car) {
  saleTargetCar.value = car
  showSaleModal.value = true
}

// Called when SaleModal emits 'sale-recorded'
// Removes the sold car from the local list immediately (no refetch needed)
function onSaleRecorded(carId) {
  allCars.value = allCars.value.filter(c => c.id !== carId)
}

// Toggle a car between available ↔ reserved
async function toggleReserve(car) {
  togglingReserve.value = car.id
  const newStatus = car.status === 'reserved' ? 'available' : 'reserved'
  const { error } = await supabase
    .from('cars')
    .update({ status: newStatus, updated_at: new Date().toISOString() })
    .eq('id', car.id)
  if (!error) {
    car.status = newStatus
  }
  togglingReserve.value = null
}

async function publishCar(car) {
  const { error } = await supabase
    .from('cars')
    .update({ status: 'available', updated_at: new Date().toISOString() })
    .eq('id', car.id)
  if (!error) {
    car.status = 'available'
  }
}

function statusLabel(s) {
  return { available: 'Disponible', sold: 'Vendu', reserved: 'Réservé', preparation: 'En préparation' }[s] || s
}
function fmt(n) {
  return new Intl.NumberFormat('fr-DZ').format(n)
}
function thumbUrl(publicId) {
  return `https://res.cloudinary.com/${CLOUD}/image/upload/f_auto,q_auto,w_80,h_56,c_fill/${publicId}`
}
</script>
