<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center px-4"
        @click.self="close"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/75 backdrop-blur-sm" @click="close" />

        <!-- Modal card -->
        <div class="relative w-full max-w-md bg-brand-gray border border-brand-border rounded-2xl shadow-2xl overflow-hidden">

          <!-- Red top accent line -->
          <div class="h-1 w-full bg-brand-silver" />

          <!-- Header -->
          <div class="px-6 pt-5 pb-4 border-b border-brand-border flex items-start justify-between gap-4">
            <div>
              <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-1">
                ENREGISTRER UNE VENTE
              </p>
              <h2 class="font-serif text-white text-xl">
                {{ targetCar ? `${targetCar.make} ${targetCar.model} ${targetCar.year}` : 'Sélectionner un véhicule' }}
              </h2>
              <p v-if="targetCar" class="font-sans text-gray-500 text-sm mt-0.5">
                Stock : {{ targetCar.price ? fmtPrice(targetCar.price) + ' DZD' : 'Prix non défini' }}
              </p>
            </div>
            <button
              @click="close"
              class="text-gray-600 hover:text-white transition-colors mt-0.5 flex-shrink-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6"  y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <!-- Body -->
          <div class="px-6 py-5 space-y-4">

            <!-- Car selector (only when no car is pre-filled) -->
            <div v-if="!car">
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                Véhicule *
              </label>
              <select
                v-model="selectedCarId"
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors"
                :class="{ 'border-amber-600': errors.car }"
              >
                <option value="">Choisir un véhicule disponible...</option>
                <optgroup label="Disponibles">
                  <option
                    v-for="c in availableCars.filter(c => c.status === 'available')"
                    :key="c.id"
                    :value="c.id"
                  >
                    {{ c.make }} {{ c.model }} {{ c.year }}
                    {{ c.price ? '— ' + fmtPrice(c.price) + ' DZD' : '' }}
                  </option>
                </optgroup>
                <optgroup label="Réservés">
                  <option
                    v-for="c in availableCars.filter(c => c.status === 'reserved')"
                    :key="c.id"
                    :value="c.id"
                  >
                    {{ c.make }} {{ c.model }} {{ c.year }} [Réservé]
                  </option>
                </optgroup>
              </select>
              <p v-if="errors.car" class="font-sans text-gray-400 text-xs mt-1">{{ errors.car }}</p>
            </div>

            <!-- Sale price -->
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                Prix de vente (DZD) *
              </label>
              <input
                v-model.number="form.salePrice"
                type="number"
                min="0"
                placeholder="Ex: 367000000"
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
                :class="{ 'border-amber-600': errors.salePrice }"
              />
              <p v-if="errors.salePrice" class="font-sans text-gray-400 text-xs mt-1">{{ errors.salePrice }}</p>
              <!-- Margin hint if car has a stock price -->
              <p
                v-if="targetCar?.price && form.salePrice && form.salePrice !== targetCar.price"
                class="font-sans text-xs mt-1.5"
                :class="form.salePrice >= targetCar.price ? 'text-green-500' : 'text-gray-400'"
              >
                {{
                  form.salePrice >= targetCar.price
                    ? `Marge : +${fmtPrice(form.salePrice - targetCar.price)} DZD`
                    : `Moins-value : -${fmtPrice(targetCar.price - form.salePrice)} DZD`
                }}
              </p>
            </div>

            <!-- Sale date -->
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                Date de vente *
              </label>
              <input
                v-model="form.saleDate"
                type="date"
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors"
                :class="{ 'border-amber-600': errors.saleDate }"
              />
              <p v-if="errors.saleDate" class="font-sans text-gray-400 text-xs mt-1">{{ errors.saleDate }}</p>
            </div>

            <!-- Buyer name (optional) -->
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                Nom de l'acheteur <span class="text-gray-600 normal-case">(optionnel)</span>
              </label>
              <input
                v-model="form.buyerName"
                type="text"
                placeholder="Ex: Mohamed Benali"
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
              />
            </div>

            <!-- Notes (optional) -->
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                Notes <span class="text-gray-600 normal-case">(optionnel)</span>
              </label>
              <textarea
                v-model="form.notes"
                rows="2"
                placeholder="Ex: Payé en espèces, livraison à Oran..."
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600 resize-none"
              />
            </div>

            <!-- Error banner -->
            <div
              v-if="submitError"
              class="bg-amber-900/30 border border-amber-800/60 text-amber-300 font-sans text-sm px-4 py-3 rounded-lg flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {{ submitError }}
            </div>

          </div>

          <!-- Footer -->
          <div class="px-6 pb-6 flex gap-3">
            <button
              @click="close"
              class="flex-1 border border-brand-border text-gray-400 font-sans text-sm py-3 rounded-lg hover:text-white hover:border-gray-500 transition-colors"
              :disabled="submitting"
            >
              Annuler
            </button>
            <button
              @click="confirmSale"
              :disabled="submitting"
              class="flex-1 bg-brand-silver text-brand-black font-sans text-sm py-3 rounded-lg hover:bg-gray-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <svg v-if="submitting" class="animate-spin w-4 h-4"
                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10"
                  stroke="currentColor" stroke-width="4"/>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="1" x2="12" y2="23"/>
                <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
              </svg>
              {{ submitting ? 'Enregistrement...' : 'Confirmer la vente' }}
            </button>
          </div>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { supabase } from '../../lib/supabase.js'

// ─── Props & emits ──────────────────────────────────────────────────────────
const props = defineProps({
  modelValue:     { type: Boolean, default: false },
  car:            { type: Object,  default: null  },   // pre-filled car
  availableCars:  { type: Array,   default: () => [] }, // for dropdown
})
const emit = defineEmits(['update:modelValue', 'sale-recorded'])

// ─── State ──────────────────────────────────────────────────────────────────
const selectedCarId = ref('')
const submitting    = ref(false)
const submitError   = ref('')

const form = reactive({
  salePrice: null,
  saleDate:  new Date().toISOString().split('T')[0], // today
  buyerName: '',
  notes:     '',
})

const errors = reactive({
  car:       '',
  salePrice: '',
  saleDate:  '',
})

// ─── Which car are we selling ────────────────────────────────────────────────
const targetCar = computed(() => {
  if (props.car) return props.car
  if (selectedCarId.value) {
    return props.availableCars.find(c => c.id === selectedCarId.value) || null
  }
  return null
})

// ─── Auto-fill sale price from car's listed price ───────────────────────────
watch(targetCar, (newCar) => {
  if (newCar?.price && !form.salePrice) {
    form.salePrice = newCar.price
  }
})

// ─── Reset form when modal opens ────────────────────────────────────────────
watch(() => props.modelValue, (open) => {
  if (open) {
    selectedCarId.value  = ''
    submitting.value     = false
    submitError.value    = ''
    errors.car           = ''
    errors.salePrice     = ''
    errors.saleDate      = ''
    form.salePrice       = props.car?.price || null
    form.saleDate        = new Date().toISOString().split('T')[0]
    form.buyerName       = ''
    form.notes           = ''
  }
})

// ─── Validation ─────────────────────────────────────────────────────────────
function validate() {
  errors.car       = ''
  errors.salePrice = ''
  errors.saleDate  = ''
  let valid = true

  if (!props.car && !selectedCarId.value) {
    errors.car = 'Veuillez sélectionner un véhicule.'
    valid = false
  }
  if (!form.salePrice || form.salePrice <= 0) {
    errors.salePrice = 'Le prix de vente est obligatoire.'
    valid = false
  }
  if (!form.saleDate) {
    errors.saleDate = 'La date de vente est obligatoire.'
    valid = false
  }
  return valid
}

// ─── Confirm sale — calls the Supabase RPC function ─────────────────────────
async function confirmSale() {
  if (!validate()) return

  submitting.value  = true
  submitError.value = ''

  const carId = props.car?.id || selectedCarId.value

  try {
    const { data, error } = await supabase.rpc('record_sale', {
      p_car_id:     carId,
      p_sale_price: form.salePrice,
      p_sale_date:  form.saleDate,
      p_buyer_name: form.buyerName.trim() || null,
      p_notes:      form.notes.trim()     || null,
    })

    if (error) {
      // Schema cache error — tell user to retry in a moment
      if (error.message?.includes('schema cache') || error.message?.includes('Could not find')) {
        submitError.value = 'Erreur de connexion temporaire. Attendez 10 secondes et réessayez.'
      } else {
        submitError.value = `Erreur : ${error.message}`
      }
      submitting.value = false
      return
    }

    if (!data?.success) {
      submitError.value = data?.error || 'Une erreur est survenue.'
      submitting.value = false
      return
    }

    // Success
    submitting.value = false
    emit('sale-recorded', carId)
    close()

  } catch (err) {
    submitError.value = `Erreur inattendue : ${err.message}`
    submitting.value = false
  }
}

// ─── Close modal ─────────────────────────────────────────────────────────────
function close() {
  if (submitting.value) return
  emit('update:modelValue', false)
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function fmtPrice(n) {
  return new Intl.NumberFormat('fr-DZ').format(n)
}
</script>

<style scoped>
/* Modal transition */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.25s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(0.96) translateY(8px);
}

/* Native date input dark styling */
input[type="date"]::-webkit-calendar-picker-indicator {
  filter: invert(0.5);
  cursor: pointer;
}
input[type="date"]::-webkit-calendar-picker-indicator:hover {
  filter: invert(0.8);
}
</style>
