<template>
  <AdminLayout>
    <template #title>
      <span class="font-sans text-white font-medium text-base">Propositions</span>
    </template>

    <!-- Header -->
    <div class="mb-6">
      <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-1">REÇUES</p>
      <h1 class="font-serif text-white text-2xl mb-4">Propositions de vente</h1>

      <!-- Count badges -->
      <div class="flex flex-wrap gap-2">
        <span class="font-sans text-xs px-3 py-1.5 rounded-lg bg-yellow-900/30 text-yellow-400 border border-yellow-800/50">
          En attente : {{ counts.pending }}
        </span>
        <span class="font-sans text-xs px-3 py-1.5 rounded-lg bg-green-900/30 text-green-400 border border-green-800/50">
          Acceptées : {{ counts.accepted }}
        </span>
        <span class="font-sans text-xs px-3 py-1.5 rounded-lg bg-red-900/30 text-red-400 border border-red-800/50">
          Refusées : {{ counts.rejected }}
        </span>
        <span class="font-sans text-xs px-3 py-1.5 rounded-lg bg-brand-gray border border-brand-border text-gray-400">
          Total : {{ counts.total }}
        </span>
      </div>
    </div>

    <!-- Filter pills -->
    <div class="flex gap-2 mb-6 flex-wrap">
      <button
        v-for="f in filterOptions" :key="f.value"
        @click="activeFilter = f.value"
        class="font-sans text-xs px-4 py-2 rounded-lg transition-colors border"
        :class="activeFilter === f.value
          ? 'bg-brand-red text-white border-brand-red'
          : 'bg-brand-gray border-brand-border text-gray-400 hover:text-white hover:border-gray-500'"
      >
        {{ f.label }}
      </button>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="space-y-4">
      <div v-for="i in 3" :key="i"
        class="bg-brand-gray border border-brand-border rounded-xl h-44 animate-pulse" />
    </div>

    <!-- Empty -->
    <div
      v-else-if="filteredProposals.length === 0"
      class="bg-brand-gray border border-brand-border rounded-xl p-16 text-center"
    >
      <svg class="mx-auto mb-4 text-gray-700"
        xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" stroke-width="1.5"
        stroke-linecap="round" stroke-linejoin="round">
        <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/>
        <path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"/>
      </svg>
      <p class="font-sans text-gray-500 text-sm">Aucune proposition dans cette catégorie.</p>
    </div>

    <!-- Proposal cards -->
    <div v-else class="space-y-4">
      <div
        v-for="p in filteredProposals" :key="p.id"
        class="bg-brand-gray border border-l-4 border-brand-border rounded-xl p-5 transition-colors"
        :class="{
          'border-l-yellow-500': p.status === 'pending',
          'border-l-green-500':  p.status === 'accepted',
          'border-l-red-700':    p.status === 'rejected',
        }"
      >
        <!-- Header row -->
        <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
          <div>
            <h3 class="font-serif text-white text-lg font-semibold">
              {{ p.make }} {{ p.model }} {{ p.year }}
            </h3>
            <p class="font-sans text-gray-400 text-sm mt-0.5">
              {{ p.client_name }}
              <span class="mx-1 text-gray-600">·</span>
              {{ p.client_phone }}
            </p>
            <p class="font-sans text-gray-600 text-xs mt-0.5">{{ fmtDate(p.created_at) }}</p>
          </div>
          <span
            class="self-start font-sans text-xs px-3 py-1 rounded-full border flex-shrink-0"
            :class="{
              'bg-yellow-900/30 text-yellow-400 border-yellow-800/50': p.status === 'pending',
              'bg-green-900/30  text-green-400  border-green-800/50':  p.status === 'accepted',
              'bg-red-900/30    text-red-400    border-red-800/50':     p.status === 'rejected',
            }"
          >
            {{ { pending: 'En attente', accepted: 'Acceptée', rejected: 'Refusée' }[p.status] }}
          </span>
        </div>

        <!-- Vehicle details -->
        <div class="flex flex-wrap gap-x-5 gap-y-1 mb-3">
          <span v-if="p.mileage"      class="font-sans text-gray-400 text-sm">{{ fmtNum(p.mileage) }} km</span>
          <span v-if="p.fuel_type"    class="font-sans text-gray-400 text-sm">{{ p.fuel_type }}</span>
          <span v-if="p.asking_price" class="font-sans text-brand-gold text-sm font-medium">
            {{ fmtNum(p.asking_price) }} DZD
          </span>
          <span v-if="p.condition"    class="font-sans text-gray-500 text-sm">{{ p.condition }}</span>
        </div>

        <!-- Photos -->
        <div v-if="p.images && p.images.length > 0" class="flex gap-2 mb-3 flex-wrap">
          <div
            v-for="(img, idx) in p.images.slice(0, 4)" :key="idx"
            class="relative w-20 h-14 rounded-lg overflow-hidden bg-brand-input flex-shrink-0"
          >
            <img
              :src="thumbUrl(img)"
              class="w-full h-full object-cover"
              alt="photo"
            />
            <div
              v-if="idx === 3 && p.images.length > 4"
              class="absolute inset-0 bg-black/65 flex items-center justify-center font-sans text-white text-xs font-bold"
            >
              +{{ p.images.length - 4 }}
            </div>
          </div>
        </div>
        <p v-else class="font-sans text-gray-600 text-xs italic mb-3">Aucune photo jointe.</p>

        <!-- Description -->
        <p v-if="p.description" class="font-sans text-gray-400 text-sm leading-relaxed mb-3">
          {{ p.description }}
        </p>

        <!-- Admin notes -->
        <div class="mb-4">
          <label class="font-sans text-gray-600 text-xs mb-1.5 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0110 0v4"/>
            </svg>
            Notes privées (non visibles par le client)
          </label>
          <textarea
            v-model="notesMap[p.id]"
            @blur="saveNote(p.id)"
            rows="2"
            placeholder="Ajouter une note interne..."
            class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-700 resize-none"
          />
        </div>

        <!-- Action buttons -->
        <div class="flex flex-wrap gap-2">

          <!-- Accept / Reject only when pending -->
          <template v-if="p.status === 'pending'">
            <button
              @click="updateStatus(p, 'accepted')"
              class="inline-flex items-center gap-1.5 bg-green-900/30 border border-green-700/50 text-green-300 font-sans text-sm px-4 py-2 rounded-lg hover:bg-green-900/60 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2.5"
                stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Accepter
            </button>
            <button
              @click="updateStatus(p, 'rejected')"
              class="inline-flex items-center gap-1.5 bg-red-900/30 border border-red-700/50 text-red-300 font-sans text-sm px-4 py-2 rounded-lg hover:bg-red-900/60 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2.5"
                stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6"  y1="6" x2="18" y2="18"/>
              </svg>
              Refuser
            </button>
          </template>

          <!-- WhatsApp — always shown -->
          <a
            :href="waLink(p)"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 bg-wa-green/20 border border-wa-green/40 text-wa-green font-sans text-sm px-4 py-2 rounded-lg hover:bg-wa-green hover:text-black transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.112 1.523 5.836L.057 23.855a.5.5 0 00.617.617l5.973-1.462A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.805 9.805 0 01-5.031-1.386l-.357-.212-3.717.91.929-3.618-.234-.375A9.805 9.805 0 012.182 12C2.182 6.568 6.568 2.182 12 2.182S21.818 6.568 21.818 12 17.432 21.818 12 21.818z"/>
            </svg>
            WhatsApp
          </a>

          <!-- Call — always shown -->
          <a
            :href="`tel:${p.client_phone}`"
            class="inline-flex items-center gap-1.5 bg-brand-input border border-brand-border text-gray-400 font-sans text-sm px-4 py-2 rounded-lg hover:text-white hover:border-gray-500 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .98h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
            Appeler
          </a>

        </div>
      </div>
    </div>

  </AdminLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import AdminLayout from '../../components/admin/AdminLayout.vue'
import { supabase } from '../../lib/supabase.js'

const CLOUD        = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const proposals    = ref([])
const loading      = ref(true)
const activeFilter = ref('all')
const notesMap     = ref({})

const filterOptions = [
  { label: 'Toutes',     value: 'all'      },
  { label: 'En attente', value: 'pending'  },
  { label: 'Acceptées',  value: 'accepted' },
  { label: 'Refusées',   value: 'rejected' },
]

const counts = computed(() => ({
  pending:  proposals.value.filter(p => p.status === 'pending').length,
  accepted: proposals.value.filter(p => p.status === 'accepted').length,
  rejected: proposals.value.filter(p => p.status === 'rejected').length,
  total:    proposals.value.length,
}))

const filteredProposals = computed(() =>
  activeFilter.value === 'all'
    ? proposals.value
    : proposals.value.filter(p => p.status === activeFilter.value)
)

onMounted(async () => {
  const { data } = await supabase
    .from('proposals')
    .select('*')
    .order('created_at', { ascending: false })
  proposals.value = data || []
  data?.forEach(p => { notesMap.value[p.id] = p.admin_notes || '' })
  loading.value = false

  // Realtime: new proposal arrives
  supabase
    .channel('proposals-page')
    .on('postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'proposals' },
      payload => {
        proposals.value.unshift(payload.new)
        notesMap.value[payload.new.id] = ''
      }
    )
    .subscribe()
})

async function updateStatus(proposal, status) {
  await supabase.from('proposals').update({ status }).eq('id', proposal.id)
  proposal.status = status
}

async function saveNote(id) {
  await supabase.from('proposals')
    .update({ admin_notes: notesMap.value[id] })
    .eq('id', id)
}

function waLink(p) {
  const num = (p.client_whatsapp || p.client_phone)
    .replace(/\D/g, '')
    .replace(/^0/, '213')
  const msg = encodeURIComponent(
    `Bonjour ${p.client_name}, concernant votre ${p.make} ${p.model} ${p.year} proposé à Auto Ouest Plus 13...`
  )
  return `https://wa.me/${num}?text=${msg}`
}

function fmtDate(d) {
  return new Date(d).toLocaleDateString('fr-FR', {
    day: '2-digit', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}
function fmtNum(n) { return new Intl.NumberFormat('fr-DZ').format(n) }
function thumbUrl(id) {
  return `https://res.cloudinary.com/${CLOUD}/image/upload/f_auto,q_auto,w_80,h_56,c_fill/${id}`
}
</script>
