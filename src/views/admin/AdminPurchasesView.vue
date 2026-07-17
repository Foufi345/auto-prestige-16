<template>
  <AdminLayout>
    <template #title>
      <span class="font-sans text-white font-medium text-base">Achats</span>
    </template>

    <!-- Page header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-1">GESTION</p>
        <h1 class="font-serif text-white text-2xl">Véhicules achetés</h1>
      </div>
      <button
        @click="showForm = true"
        class="inline-flex items-center gap-2 bg-brand-silver text-brand-black font-sans text-sm px-5 py-2.5 rounded-lg hover:bg-gray-400 transition-colors flex-shrink-0"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" stroke-width="2.5"
          stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5"  y1="12" x2="19" y2="12"/>
        </svg>
        Ajouter un achat
      </button>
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
          placeholder="Rechercher (client, marque, modèle)..."
          class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm pl-9 pr-4 py-2.5 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
        />
      </div>
    </div>

    <!-- Loading skeletons -->
    <div v-if="loading" class="space-y-3">
      <div v-for="i in 5" :key="i"
        class="bg-brand-gray border border-brand-border rounded-xl h-20 animate-pulse" />
    </div>

    <!-- Empty state -->
    <div
      v-else-if="filteredPurchases.length === 0"
      class="bg-brand-gray border border-brand-border rounded-xl p-16 text-center"
    >
      <svg class="mx-auto mb-4 text-gray-700"
        xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="1.5"
        stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10 9 9 9 8 9"></polyline>
      </svg>
      <p class="font-sans text-gray-500 text-sm mb-2">Aucun achat trouvé.</p>
      <button
        @click="search = ''"
        class="font-sans text-brand-gold text-xs hover:text-yellow-300 underline"
      >
        Réinitialiser la recherche
      </button>
    </div>

    <!-- Purchases list -->
    <div v-else class="space-y-3">
      <div
        v-for="purchase in filteredPurchases" :key="purchase.id"
        class="bg-brand-gray border border-brand-border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-gray-600 transition-colors"
      >
        <!-- Info -->
        <div class="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <!-- Client Details -->
          <div>
            <p class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1">Fournisseur</p>
            <p class="font-sans text-white font-medium text-sm">{{ purchase.supplier_name }}</p>
            <p v-if="purchase.supplier_phone" class="font-sans text-gray-500 text-xs mt-0.5">{{ purchase.supplier_phone }}</p>
            <p v-if="purchase.supplier_email" class="font-sans text-gray-500 text-xs mt-0.5">{{ purchase.supplier_email }}</p>
          </div>
          
          <!-- Car Details -->
          <div>
            <p class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1">Véhicule</p>
            <p class="font-sans text-white font-medium text-sm">{{ purchase.cars?.make }} {{ purchase.cars?.model }}</p>
            <p class="font-sans text-gray-500 text-xs mt-0.5">Année: {{ purchase.cars?.year }}</p>
            <div class="flex flex-wrap gap-1 mt-1.5">
              <span v-if="purchase.cars?.mileage != null" class="font-sans text-xs bg-brand-input px-1.5 py-0.5 rounded text-gray-400 border border-brand-border">{{ fmt(purchase.cars?.mileage) }} km</span>
              <span v-if="purchase.cars?.fuel_type" class="font-sans text-xs bg-brand-input px-1.5 py-0.5 rounded text-gray-400 border border-brand-border">{{ purchase.cars?.fuel_type }}</span>
            </div>
            <p v-if="purchase.cars?.vin" class="font-sans text-gray-500 text-xs mt-1 font-mono" title="VIN">VIN: {{ purchase.cars?.vin }}</p>
          </div>

          <!-- Deal Details -->
          <div>
            <p class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1">Détails de l'achat</p>
            <p class="font-sans text-brand-silver text-sm font-semibold">{{ fmt(purchase.purchase_price) }} DZD</p>
            <p class="font-sans text-gray-500 text-xs mt-0.5">{{ formatDate(purchase.purchase_date) }}</p>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-2 flex-shrink-0">
          <button
            @click="deleteTarget = purchase"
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
    <p v-if="!loading && filteredPurchases.length > 0"
      class="font-sans text-gray-600 text-xs mt-4 text-right">
      {{ filteredPurchases.length }} achat(s) affiché(s)
    </p>

    <!-- FORM MODAL -->
    <Teleport to="body">
      <div
        v-if="showForm"
        class="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto"
        @click.self="closeForm"
      >
        <div class="bg-brand-gray border border-brand-border rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh]">
          
          <div class="p-6 border-b border-white/10 flex justify-between items-center shrink-0">
            <h3 class="font-serif text-white text-xl">Ajouter un achat</h3>
            <button @click="closeForm" class="text-gray-400 hover:text-white transition">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>

          <form @submit.prevent="submitForm" class="p-6 overflow-y-auto flex-1">
            
            <h4 class="text-brand-gold font-serif text-sm uppercase tracking-widest mb-4">Informations du Fournisseur</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">Nom complet *</label>
                <input v-model="form.supplier_name" type="text" required class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">Téléphone</label>
                <input v-model="form.supplier_phone" type="text" class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors" />
              </div>
              <div class="sm:col-span-2">
                <label class="block text-gray-400 text-xs mb-1.5">Email</label>
                <input v-model="form.supplier_email" type="email" class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors" />
              </div>
            </div>

            <h4 class="text-brand-gold font-serif text-sm uppercase tracking-widest mb-4">Informations du Véhicule</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">N° de Châssis (VIN)</label>
                <input v-model="form.car_vin" type="text" class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">Marque *</label>
                <input v-model="form.car_make" type="text" required class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">Modèle *</label>
                <input v-model="form.car_model" type="text" required class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">Année *</label>
                <input v-model="form.car_year" type="number" min="1900" max="2100" required class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">Kilométrage (km)</label>
                <input v-model="form.car_mileage" type="number" class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">Couleur</label>
                <input v-model="form.car_color" type="text" class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">Carburant</label>
                <select v-model="form.car_fuel_type" class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors">
                  <option value="">Choisir...</option>
                  <option>Essence</option>
                  <option>Diesel</option>
                  <option>Hybride</option>
                  <option>Électrique</option>
                  <option>GPL</option>
                </select>
              </div>
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">Boîte de vitesses</label>
                <select v-model="form.car_transmission" class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors">
                  <option value="">Choisir...</option>
                  <option>Automatique</option>
                  <option>Manuelle</option>
                </select>
              </div>
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">Carrosserie</label>
                <select v-model="form.car_body_type" class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors">
                  <option value="">Choisir...</option>
                  <option>Citadine</option><option>Compacte</option>
                  <option>Berline</option><option>SUV / Crossover</option><option>Break</option><option>Coupé</option>
                  <option>Cabriolet</option>
                  <option>Monospace / Famille</option>
                  <option>Pick-up</option><option>Utilitaire</option>
                </select>
              </div>
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">État</label>
                <select v-model="form.car_condition" class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors">
                  <option value="used">Occasion</option>
                  <option value="new">Neuf</option>
                </select>
              </div>
            </div>

            <h4 class="text-brand-gold font-serif text-sm uppercase tracking-widest mb-4">Détails de l'Achat</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">Prix d'achat (DZD) *</label>
                <input v-model="form.purchase_price" type="number" min="0" required class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors" />
              </div>
              <div>
                <label class="block text-gray-400 text-xs mb-1.5">Date d'achat *</label>
                <input v-model="form.purchase_date" type="date" required class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors [color-scheme:dark]" />
              </div>
              <div class="sm:col-span-2">
                <label class="block text-gray-400 text-xs mb-1.5">Notes additionnelles</label>
                <textarea v-model="form.notes" rows="3" class="w-full bg-brand-input border border-brand-border text-white text-sm rounded-lg px-4 py-2.5 focus:border-brand-gold focus:outline-none transition-colors"></textarea>
              </div>
            </div>

            <div v-if="submitError" class="mb-6 p-4 bg-amber-900/30 border border-amber-800/50 rounded-lg">
              <p class="text-gray-400 text-sm">{{ submitError }}</p>
            </div>

            <div class="flex gap-3 justify-end mt-4">
              <button
                type="button"
                @click="closeForm"
                class="px-5 py-2.5 border border-brand-border text-gray-400 font-sans text-sm rounded-lg hover:text-white hover:border-gray-500 transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                :disabled="submitting"
                class="bg-brand-silver text-brand-black font-sans text-sm px-6 py-2.5 rounded-lg hover:bg-gray-400 transition-colors disabled:opacity-50"
              >
                {{ submitting ? 'Enregistrement...' : 'Enregistrer' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>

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
          <h3 class="font-serif text-white text-lg mb-2 text-center">Supprimer cet achat ?</h3>
          <p class="font-sans text-gray-500 text-sm mb-6 text-center">
            <span class="text-white font-medium">
              {{ deleteTarget.cars?.make }} {{ deleteTarget.cars?.model }}
            </span>
            sera supprimé définitivement de la liste des achats.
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
import AdminLayout from '../../components/admin/AdminLayout.vue'
import { supabase } from '../../lib/supabase.js'

const allPurchases   = ref([])
const loading        = ref(true)
const search         = ref('')
const deleteTarget   = ref(null)
const deleting       = ref(false)

// Form state
const showForm       = ref(false)
const submitting     = ref(false)
const submitError    = ref(null)

const getTodayDateString = () => {
  const d = new Date()
  let month = '' + (d.getMonth() + 1)
  let day = '' + d.getDate()
  const year = d.getFullYear()
  if (month.length < 2) month = '0' + month
  if (day.length < 2) day = '0' + day
  return [year, month, day].join('-')
}

const defaultForm = {
  supplier_name: '',
  supplier_phone: '',
  supplier_email: '',
  car_vin: '',
  car_make: '',
  car_model: '',
  car_year: new Date().getFullYear(),
  car_mileage: null,
  car_color: '',
  car_fuel_type: '',
  car_transmission: '',
  car_body_type: '',
  car_condition: 'used',
  purchase_price: null,
  purchase_date: getTodayDateString(),
  notes: ''
}

const form = ref({ ...defaultForm })

const filteredPurchases = computed(() =>
  allPurchases.value.filter(p => {
    const q = search.value.toLowerCase()
    return !q || 
      `${p.supplier_name} ${p.cars?.make} ${p.cars?.model}`.toLowerCase().includes(q)
  })
)

onMounted(async () => {
  await fetchPurchases()
})

async function fetchPurchases() {
  loading.value = true
  const { data, error } = await supabase
    .from('purchases')
    .select(`
      *,
      cars (*)
    `)
    .order('purchase_date', { ascending: false })
    .order('created_at', { ascending: false })
  
  if (!error) {
    allPurchases.value = data || []
  } else if (error.code === '42P01') {
    // Table doesn't exist yet, we silently catch it to allow UI to load
    // so user can create table later based on the implementation plan.
    allPurchases.value = []
  }
  loading.value = false
}

function closeForm() {
  showForm.value = false
  form.value = { ...defaultForm }
  submitError.value = null
}

async function submitForm() {
  submitting.value = true
  submitError.value = null
  
  try {
    // 1. Insert into Cars with status 'preparation'
    const { data: carData, error: carError } = await supabase
      .from('cars')
      .insert({
        vin: form.value.car_vin || null,
        make: form.value.car_make,
        model: form.value.car_model,
        year: form.value.car_year,
        mileage: form.value.car_mileage ?? null,
        color: form.value.car_color || null,
        fuel_type: form.value.car_fuel_type || null,
        transmission: form.value.car_transmission || null,
        body_type: form.value.car_body_type || null,
        condition: form.value.car_condition || 'used',
        status: 'preparation',
      })
      .select('id')
      .single()

    if (carError) throw carError

    // 2. Insert into Purchases
    const { data: purchaseData, error: purchaseError } = await supabase
      .from('purchases')
      .insert({
        car_id: carData.id,
        supplier_name: form.value.supplier_name,
        supplier_phone: form.value.supplier_phone || null,
        supplier_email: form.value.supplier_email || null,
        purchase_price: form.value.purchase_price,
        purchase_date: form.value.purchase_date,
        notes: form.value.notes || null
      })
      .select(`*, cars(*)`)
      .single()

    if (purchaseError) throw purchaseError

    // Add to list and close
    if (purchaseData) {
      allPurchases.value.unshift(purchaseData)
    }
    closeForm()
  } catch (err) {
    console.error('Error adding purchase:', err)
    if (err.code === '42P01') {
      submitError.value = "La table 'purchases' n'existe pas dans Supabase. Veuillez exécuter le script SQL fourni."
    } else {
      submitError.value = err.message || "Une erreur est survenue lors de l'enregistrement."
    }
  } finally {
    submitting.value = false
  }
}

async function executeDelete() {
  if (!deleteTarget.value) return
  deleting.value = true
  
  const { error } = await supabase
    .from('purchases')
    .delete()
    .eq('id', deleteTarget.value.id)
    
  if (!error) {
    allPurchases.value = allPurchases.value.filter(p => p.id !== deleteTarget.value.id)
  }
  
  deleteTarget.value = null
  deleting.value = false
}

function fmt(n) {
  if (n == null) return ''
  return new Intl.NumberFormat('fr-DZ').format(n)
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return new Intl.DateTimeFormat('fr-FR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(d)
}
</script>
