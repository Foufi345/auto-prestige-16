<template>
  <AdminLayout>
    <template #title>
      <span class="font-sans text-white font-medium text-base">
        {{ isEditMode ? 'Modifier le véhicule' : 'Ajouter un véhicule' }}
      </span>
    </template>

    <!-- Loading state (edit mode only) -->
    <div v-if="fetching" class="flex items-center justify-center py-32">
      <svg class="animate-spin w-8 h-8 text-brand-silver"
        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10"
          stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
    </div>

    <div v-else class="max-w-5xl mx-auto">

      <!-- Top bar: back link + action buttons -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <RouterLink
          to="/admino139/voitures"
          class="inline-flex items-center gap-1.5 font-sans text-gray-500 text-sm hover:text-white transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          Retour à la liste
        </RouterLink>

        <div class="flex items-center gap-3">
          <RouterLink
            to="/admino139/voitures"
            class="font-sans text-gray-400 text-sm px-4 py-2.5 border border-brand-border rounded-lg hover:text-white hover:border-gray-500 transition-colors"
          >
            Annuler
          </RouterLink>
          <button
            @click="saveCar"
            :disabled="saving"
            class="inline-flex items-center gap-2 bg-brand-silver text-brand-black font-sans text-sm px-6 py-2.5 rounded-lg hover:bg-gray-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg v-if="saving" class="animate-spin w-4 h-4"
              xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10"
                stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="14" height="14"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/>
              <polyline points="17 21 17 13 7 13 7 21"/>
              <polyline points="7 3 7 8 15 8"/>
            </svg>
            {{ saving ? 'Enregistrement...' : isEditMode ? 'Enregistrer les modifications' : 'Publier le véhicule' }}
          </button>
        </div>
      </div>

      <!-- Page title -->
      <div class="mb-8">
        <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-1">
          {{ isEditMode ? 'MODIFICATION' : 'NOUVEAU VÉHICULE' }}
        </p>
        <h1 class="font-serif text-white text-2xl">
          {{ isEditMode
              ? `${form.make} ${form.model} ${form.year}`
              : 'Ajouter un véhicule au stock' }}
        </h1>
      </div>

      <!-- Validation error banner -->
      <div
        v-if="validationError"
        class="bg-amber-900/30 border border-amber-800/60 text-amber-300 font-sans text-sm px-4 py-3 rounded-lg mb-6 flex items-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        {{ validationError }}
      </div>

      <!-- Two-column layout: form left (65%) + sidebar right (35%) -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <!-- LEFT: form sections (takes 2 of 3 columns) -->
        <div class="lg:col-span-2 space-y-5">

          <!-- SECTION 1: Informations générales -->
          <div class="bg-brand-gray border border-brand-border rounded-xl p-6">
            <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-5">
              INFORMATIONS GÉNÉRALES
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

              <div>
                <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                  N° de Châssis (VIN)
                </label>
                <input
                  v-model="form.vin"
                  type="text"
                  placeholder="Optionnel"
                  class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
                />
              </div>

              <div>
                <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                  Marque *
                </label>
                <input
                  v-model="form.make"
                  type="text"
                  placeholder="Ex: Audi, Kia, Mercedes"
                  class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
                  :class="{ 'border-amber-600': errors.make }"
                />
                <p v-if="errors.make" class="font-sans text-gray-400 text-xs mt-1">{{ errors.make }}</p>
              </div>

              <div>
                <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                  Modèle *
                </label>
                <input
                  v-model="form.model"
                  type="text"
                  placeholder="Ex: RS6, Sportage, GLE"
                  class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
                  :class="{ 'border-amber-600': errors.model }"
                />
                <p v-if="errors.model" class="font-sans text-gray-400 text-xs mt-1">{{ errors.model }}</p>
              </div>

              <div>
                <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                  Année *
                </label>
                <input
                  v-model.number="form.year"
                  type="number"
                  :min="1990"
                  :max="new Date().getFullYear() + 1"
                  placeholder="Ex: 2023"
                  class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
                  :class="{ 'border-amber-600': errors.year }"
                />
                <p v-if="errors.year" class="font-sans text-gray-400 text-xs mt-1">{{ errors.year }}</p>
              </div>

              <div>
                <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                  Prix (DZD)
                </label>
                <input
                  v-model.number="form.price"
                  type="number"
                  placeholder="Ex: 367000000"
                  class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
                />
              </div>

              <div>
                <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                  Kilométrage (km)
                </label>
                <input
                  v-model.number="form.mileage"
                  type="number"
                  placeholder="Ex: 0 ou 45000"
                  class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
                />
              </div>

              <div>
                <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                  Couleur
                </label>
                <input
                  v-model="form.color"
                  type="text"
                  placeholder="Ex: Noir Mythos, Blanc"
                  class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
                />
              </div>

              <div>
                <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                  Carburant
                </label>
                <select
                  v-model="form.fuel_type"
                  class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors"
                >
                  <option value="">Choisir...</option>
                  <option>Essence</option>
                  <option>Diesel</option>
                  <option>Hybride</option>
                  <option>Électrique</option>
                  <option>GPL</option>
                </select>
              </div>

              <div>
                <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                  Boîte de vitesses
                </label>
                <select
                  v-model="form.transmission"
                  class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors"
                >
                  <option value="">Choisir...</option>
                  <option>Automatique</option>
                  <option>Manuelle</option>
                </select>
              </div>

              <div>
                <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                  Carrosserie
                </label>
                <select
                  v-model="form.body_type"
                  class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors"
                >
                  <option value="">Choisir...</option>
                  <option>Citadine</option><option>Compacte</option>
                  <option>Berline</option><option>SUV / Crossover</option><option>Break</option><option>Coupé</option>
                  <option>Cabriolet</option>
                  <option>Monospace / Famille</option>
                  <option>Pick-up</option><option>Utilitaire</option>
                </select>
              </div>

              <div>
                <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                  État
                </label>
                <select
                  v-model="form.condition"
                  class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors"
                >
                  <option value="used">Occasion</option>
                  <option value="new">Neuf</option>
                </select>
              </div>

              <div>
                <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                  Statut
                </label>
                <select
                  v-model="form.status"
                  class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors"
                >
                  <option value="available">Disponible</option>
                  <option value="sold">Vendu</option>
                  <option value="reserved">Réservé</option>
                </select>
              </div>

            </div>

            <!-- Featured toggle -->
            <div class="flex items-center justify-between mt-5 pt-5 border-t border-brand-border">
              <div>
                <p class="font-sans text-white text-sm font-medium">Mettre en vedette</p>
                <p class="font-sans text-gray-500 text-xs mt-0.5">
                  Ce véhicule apparaîtra en premier sur la page d'accueil
                </p>
              </div>
              <button
                type="button"
                @click="form.featured = !form.featured"
                class="relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none flex-shrink-0"
                :class="form.featured ? 'bg-brand-silver' : 'bg-brand-border'"
              >
                <span
                  class="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200"
                  :class="form.featured ? 'translate-x-5' : 'translate-x-0'"
                />
              </button>
            </div>
          </div>

          <!-- SECTION 2: Description publique -->
          <div class="bg-brand-gray border border-brand-border rounded-xl p-6">
            <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-2">
              DESCRIPTION PUBLIQUE
            </p>
            <p class="font-sans text-gray-500 text-xs mb-4">
              Ce texte est visible par les clients sur la fiche du véhicule.
            </p>
            <textarea
              v-model="form.description"
              rows="5"
              placeholder="Décrivez le véhicule : équipements, historique, état général, options importantes..."
              class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600 resize-none"
            />
            <p class="font-sans text-gray-600 text-xs text-right mt-1">
              {{ form.description.length }} / 2000 caractères
            </p>
          </div>

          <!-- SECTION 3: Notes admin privées -->
          <div class="bg-brand-gray border border-l-4 border-brand-border border-l-brand-gold rounded-xl p-6">
            <div class="flex items-center gap-2 mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="#C9A84C" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
              <p class="font-sans text-brand-gold text-xs uppercase tracking-widest">
                NOTES PRIVÉES — ADMIN UNIQUEMENT
              </p>
            </div>
            <p class="font-sans text-gray-400 text-xs mb-4">
              ⚠️ Ces notes ne sont JAMAIS affichées aux clients.
            </p>
            <textarea
              v-model="form.admin_notes"
              rows="3"
              placeholder="Historique d'achat, marge bénéficiaire, contact fournisseur, remarques internes..."
              class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-700 resize-none"
            />
          </div>

          <!-- SECTION 4: Photos -->
          <div class="bg-brand-gray border border-brand-border rounded-xl p-6 mb-6">
            <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-2">
              PHOTOS DU VÉHICULE
            </p>
            <p class="font-sans text-gray-500 text-xs mb-5">
              La première photo sera utilisée comme photo principale sur les listes et la fiche.
            </p>

            <CarImageUploader v-model="form.images" :max-files="10" />
          </div>

          <!-- DANGER ZONE (edit mode only) -->
          <div
            v-if="isEditMode"
            class="bg-amber-900/10 border border-amber-900/40 rounded-xl p-6"
          >
            <p class="font-sans text-gray-400 text-xs uppercase tracking-widest mb-2">ZONE DANGEREUSE</p>
            <p class="font-sans text-gray-500 text-sm mb-4">
              La suppression est irréversible. Toutes les données de ce véhicule seront effacées définitivement.
            </p>
            <button
              @click="showDeleteModal = true"
              class="inline-flex items-center gap-2 border border-amber-800 text-gray-400 font-sans text-sm px-5 py-2.5 rounded-lg hover:bg-amber-900/30 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                <path d="M10 11v6"/><path d="M14 11v6"/>
              </svg>
              Supprimer ce véhicule
            </button>
          </div>

        </div>

        <!-- RIGHT SIDEBAR (1 of 3 columns) -->
        <div class="space-y-5">

          <!-- Preview card -->
          <div class="bg-brand-gray border border-brand-border rounded-xl overflow-hidden sticky top-24">
            <div class="relative h-40 bg-brand-input flex items-center justify-center">
              <img
                v-if="form.images.length > 0"
                :src="thumbUrl(form.images[0])"
                class="w-full h-full object-cover"
                alt="Aperçu"
              />
              <div v-else class="flex flex-col items-center gap-2">
                <svg class="text-gray-700"
                  xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" stroke-width="1.5"
                  stroke-linecap="round" stroke-linejoin="round">
                  <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
                <p class="font-sans text-gray-600 text-xs">Aucune photo</p>
              </div>

              <!-- Featured badge -->
              <div v-if="form.featured"
                class="absolute top-2 left-2 bg-brand-gold text-black font-sans text-xs px-2 py-0.5 font-medium rounded">
                EN VEDETTE
              </div>

              <!-- Condition badge -->
              <div
                class="absolute top-2 right-2 font-sans text-xs px-2 py-0.5 rounded"
                :class="form.condition === 'new'
                  ? 'bg-brand-silver text-brand-black'
                  : 'bg-brand-gray text-gray-400 border border-brand-border'"
              >
                {{ form.condition === 'new' ? 'NEUF' : 'OCCASION' }}
              </div>
            </div>

            <div class="p-4">
              <p class="font-sans text-brand-gold text-xs uppercase tracking-wider mb-1">
                {{ form.make || 'Marque' }}
              </p>
              <p class="font-serif text-white text-base font-semibold">
                {{ form.model || 'Modèle' }} {{ form.year || '' }}
              </p>
              <p class="font-sans text-brand-silver font-bold text-sm mt-1">
                {{ form.price ? fmtPrice(form.price) + ' DZD' : 'Prix non défini' }}
              </p>
              <p v-if="form.vin" class="font-sans text-gray-500 text-xs mt-1 font-mono">
                VIN: {{ form.vin }}
              </p>
              <div class="flex flex-wrap gap-1.5 mt-3">
                <span v-if="form.mileage != null"
                  class="font-sans text-xs text-gray-500 bg-brand-input px-2 py-1 rounded">
                  {{ fmtPrice(form.mileage) }} km
                </span>
                <span v-if="form.fuel_type"
                  class="font-sans text-xs text-gray-500 bg-brand-input px-2 py-1 rounded">
                  {{ form.fuel_type }}
                </span>
                <span v-if="form.body_type"
                  class="font-sans text-xs text-gray-500 bg-brand-input px-2 py-1 rounded">
                  {{ form.body_type }}
                </span>
              </div>
              <div class="mt-3 pt-3 border-t border-brand-border">
                <p class="font-sans text-gray-600 text-xs">
                  Aperçu de la fiche client
                </p>
              </div>
            </div>
          </div>

          <!-- Status summary -->
          <div class="bg-brand-gray border border-brand-border rounded-xl p-4">
            <p class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-3">STATUT</p>
            <div class="flex items-center gap-2">
              <span
                class="w-2 h-2 rounded-full flex-shrink-0"
                :class="{
                  'bg-green-400':  form.status === 'available',
                  'bg-amber-400':    form.status === 'sold',
                  'bg-yellow-400': form.status === 'reserved',
                }"
              />
              <span class="font-sans text-white text-sm">
                {{ { available: 'Disponible', sold: 'Vendu', reserved: 'Réservé' }[form.status] }}
              </span>
            </div>
            <div class="flex items-center gap-2 mt-2">
              <span
                class="w-2 h-2 rounded-full flex-shrink-0"
                :class="form.featured ? 'bg-brand-gold' : 'bg-brand-border'"
              />
              <span class="font-sans text-sm" :class="form.featured ? 'text-brand-gold' : 'text-gray-600'">
                {{ form.featured ? 'En vedette' : 'Non mis en vedette' }}
              </span>
            </div>
            <div class="flex items-center gap-2 mt-2">
              <span class="w-2 h-2 rounded-full bg-brand-border flex-shrink-0" />
              <span class="font-sans text-gray-500 text-sm">
                {{ form.images.length }} photo(s)
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>

    <!-- DELETE CONFIRMATION MODAL -->
    <Teleport to="body">
      <div
        v-if="showDeleteModal"
        class="fixed inset-0 z-50 bg-black/75 flex items-center justify-center px-4"
        @click.self="showDeleteModal = false"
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
          <h3 class="font-serif text-white text-lg mb-2 text-center">Supprimer définitivement ?</h3>
          <p class="font-sans text-gray-500 text-sm mb-6 text-center">
            <span class="text-white font-medium">{{ form.make }} {{ form.model }} {{ form.year }}</span>
            sera supprimé définitivement. Cette action est irréversible.
          </p>
          <div class="flex gap-3">
            <button
              @click="showDeleteModal = false"
              class="flex-1 border border-brand-border text-gray-400 font-sans text-sm py-2.5 rounded-lg hover:text-white hover:border-gray-500 transition-colors"
            >
              Annuler
            </button>
            <button
              @click="deleteCar"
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
import { ref, reactive, computed, onMounted } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import AdminLayout from '../../components/admin/AdminLayout.vue'
import CarImageUploader from '../../components/ui/CarImageUploader.vue'
import { supabase } from '../../lib/supabase.js'

// ─── Router ────────────────────────────────────────────────────────────────
const route  = useRoute()
const router = useRouter()

// ─── Mode detection ────────────────────────────────────────────────────────
const isEditMode = computed(() => !!route.params.id)

// ─── State ─────────────────────────────────────────────────────────────────
const fetching       = ref(false)
const saving         = ref(false)
const deleting       = ref(false)
const showDeleteModal = ref(false)
const validationError = ref('')
const errors         = reactive({
  make:  '',
  model: '',
  year:  '',
})

const CLOUD         = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

// ─── Form data ─────────────────────────────────────────────────────────────
const form = reactive({
  vin:          '',
  make:         '',
  model:        '',
  year:         new Date().getFullYear(),
  price:        null,
  mileage:      null,
  color:        '',
  fuel_type:    '',
  transmission: '',
  body_type:    '',
  condition:    'used',
  status:       'available',
  description:  '',
  admin_notes:  '',
  featured:     false,
  images:       [],   // array of Cloudinary public_ids
})

// ─── On mount: fetch existing car in edit mode ──────────────────────────────
onMounted(async () => {
  if (!isEditMode.value) return

  fetching.value = true
  const { data, error } = await supabase
    .from('cars')
    .select('*')
    .eq('id', route.params.id)
    .single()

  if (error || !data) {
    console.error('Car not found:', error)
    router.push('/admino139/voitures')
    return
  }

  // Populate form with fetched data
  form.vin          = data.vin          || ''
  form.make         = data.make         || ''
  form.model        = data.model        || ''
  form.year         = data.year         || new Date().getFullYear()
  form.price        = data.price        ?? null
  form.mileage      = data.mileage      ?? null
  form.color        = data.color        || ''
  form.fuel_type    = data.fuel_type    || ''
  form.transmission = data.transmission || ''
  form.body_type    = data.body_type    || ''
  form.condition    = data.condition    || 'used'
  form.status       = data.status       || 'available'
  form.description  = data.description  || ''
  form.admin_notes  = data.admin_notes  || ''
  form.featured     = data.featured     || false
  form.images       = data.images       || []

  fetching.value = false
})

// ─── Validation ────────────────────────────────────────────────────────────
function validate() {
  errors.make  = ''
  errors.model = ''
  errors.year  = ''
  validationError.value = ''

  let valid = true

  if (!form.make.trim()) {
    errors.make = 'La marque est obligatoire.'
    valid = false
  }
  if (!form.model.trim()) {
    errors.model = 'Le modèle est obligatoire.'
    valid = false
  }
  if (!form.year || form.year < 1990 || form.year > new Date().getFullYear() + 1) {
    errors.year = 'Année invalide.'
    valid = false
  }

  if (!valid) {
    validationError.value = 'Veuillez corriger les champs en rouge avant de continuer.'
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return valid
}

// ─── Save (INSERT or UPDATE) ───────────────────────────────────────────────
async function saveCar() {
  if (!validate()) return

  saving.value = true

  const payload = {
    vin:          form.vin.trim()   || null,
    make:         form.make.trim(),
    model:        form.model.trim(),
    year:         form.year,
    price:        form.price        || null,
    mileage:      form.mileage      ?? null,
    color:        form.color.trim() || null,
    fuel_type:    form.fuel_type    || null,
    transmission: form.transmission || null,
    body_type:    form.body_type    || null,
    condition:    form.condition,
    status:       form.status,
    description:  form.description.trim()  || null,
    admin_notes:  form.admin_notes.trim()  || null,
    featured:     form.featured,
    images:       form.images,
    updated_at:   new Date().toISOString(),
  }

  let error

  if (isEditMode.value) {
    // UPDATE existing car
    const res = await supabase
      .from('cars')
      .update(payload)
      .eq('id', route.params.id)
    error = res.error
  } else {
    // INSERT new car
    const res = await supabase
      .from('cars')
      .insert(payload)
    error = res.error
  }

  saving.value = false

  if (error) {
    validationError.value = `Erreur lors de l'enregistrement : ${error.message}`
    console.error('Supabase error:', error)
    return
  }

  // Success — go back to list
  router.push('/admino139/voitures')
}

// ─── Delete ────────────────────────────────────────────────────────────────
async function deleteCar() {
  if (!isEditMode.value) return
  deleting.value = true
  const { error } = await supabase
    .from('cars')
    .delete()
    .eq('id', route.params.id)
  deleting.value = false
  showDeleteModal.value = false
  if (error) {
    console.error('Delete error:', error)
    validationError.value = 'Erreur lors de la suppression.'
    return
  }
  router.push('/admino139/voitures')
}

// ─── Image helpers ──────────────────────────────────────────────────────────
function thumbUrl(publicId) {
  const cloud = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
  return `https://res.cloudinary.com/${cloud}/image/upload/f_auto,q_auto,w_200,h_200,c_fill/${publicId}`
}

function fmtPrice(n) {
  return new Intl.NumberFormat('fr-DZ').format(n)
}
</script>
