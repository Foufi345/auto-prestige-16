<template>
  <div class="border border-white/10 rounded-xl p-5 mb-4" :class="statusClass">
    <!-- Header -->
    <div class="flex justify-between items-start mb-3">
      <div>
        <h4 class="text-white font-medium">{{ proposal.make }} {{ proposal.model }} {{ proposal.year }}</h4>
        <p class="text-gray-400 text-sm">{{ proposal.client_name }} · {{ proposal.client_phone }}</p>
        <p class="text-gray-500 text-xs mt-0.5">{{ formatDate(proposal.created_at) }}</p>
      </div>
      <span class="text-xs px-2 py-1 rounded-full" :class="statusBadge">{{ statusLabel }}</span>
    </div>

    <!-- Images -->
    <div class="flex gap-2 mb-3 overflow-x-auto">
      <img v-for="img in proposal.images" :key="img"
        :src="getCarImageUrl(img, { width: 120, height: 80 })"
        class="w-24 h-16 object-cover rounded-lg flex-shrink-0" />
    </div>

    <!-- Details -->
    <p class="text-gray-300 text-sm mb-1">Kilométrage: {{ proposal.mileage?.toLocaleString() }} km</p>
    <p class="text-gray-300 text-sm mb-1">Prix souhaité: {{ proposal.asking_price?.toLocaleString() }} DZD</p>
    <p class="text-gray-400 text-sm mb-4">{{ proposal.description }}</p>

    <!-- Admin notes input -->
    <textarea v-model="adminNotes" placeholder="Notes admin (privées)..."
      class="bg-black/40 text-white border border-white/20 rounded-lg px-3 py-2 w-full text-sm mb-3" rows="2" />

    <!-- Actions -->
    <div class="flex flex-wrap gap-2">
      <button v-if="proposal.status === 'pending'" @click="accept"
        class="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition">
        ✅ Accepter
      </button>
      <button v-if="proposal.status === 'pending'" @click="reject"
        class="bg-amber-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-400 transition">
        ❌ Refuser
      </button>
      <!-- WhatsApp direct button -->
      <a :href="`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`" target="_blank"
        class="bg-green-500 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-green-600 transition">
        <span>💬</span> WhatsApp
      </a>
      <!-- Call button -->
      <a :href="`tel:${proposal.client_phone}`"
        class="bg-brand-gray border border-white/20 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:border-brand-red/60 transition">
        📞 Appeler
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { supabase } from '@/lib/supabase'
import { getCarImageUrl } from '@/lib/cloudinary'

const props = defineProps({ proposal: Object })
const emit = defineEmits(['update'])
const adminNotes = ref(props.proposal.admin_notes || '')

const whatsappNumber = computed(() =>
  (props.proposal.client_whatsapp || props.proposal.client_phone).replace(/\s+/g, '').replace(/^0/, '213'))

const whatsappMessage = computed(() =>
  encodeURIComponent(`Bonjour ${props.proposal.client_name}, concernant votre ${props.proposal.make} ${props.proposal.model} ${props.proposal.year}...`))

const updateProposal = async (status) => {
  await supabase.from('proposals').update({ status, admin_notes: adminNotes.value }).eq('id', props.proposal.id)
  emit('update')
}
const accept = () => updateProposal('accepted')
const reject = () => updateProposal('rejected')

const statusLabel = computed(() => ({ pending: 'En attente', accepted: 'Acceptée', rejected: 'Refusée' }[props.proposal.status]))
const statusBadge = computed(() => ({ pending: 'bg-yellow-900/50 text-yellow-400', accepted: 'bg-green-900/50 text-green-400', rejected: 'bg-amber-900/50 text-gray-400' }[props.proposal.status]))
const statusClass = computed(() => ({ accepted: 'border-green-800/40', rejected: 'border-amber-900/40', pending: '' }[props.proposal.status]))
const formatDate = (d) => new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })
</script>
