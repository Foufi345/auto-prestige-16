<template>
  <AdminLayout>
    <div class="space-y-8">

      <!-- Stats Row -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div v-for="stat in stats" :key="stat.label"
          class="bg-brand-gray border border-white/10 rounded-xl p-5">
          <p class="text-gray-400 text-xs uppercase tracking-wider">{{ stat.label }}</p>
          <p class="text-white text-2xl font-serif mt-1">{{ stat.value }}</p>
          <p class="text-brand-gold text-xs mt-1">{{ stat.trend }}</p>
        </div>
      </div>

      <!-- Sales Chart (Chart.js via CDN) -->
      <div class="bg-brand-gray border border-white/10 rounded-xl p-6">
        <h3 class="text-white font-serif text-lg mb-4">Ventes par mois</h3>
        <canvas ref="chartCanvas" height="120"></canvas>
      </div>

      <!-- Recent Proposals Notifications -->
      <div class="bg-brand-gray border border-white/10 rounded-xl p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-white font-serif text-lg">Nouvelles propositions</h3>
          <span v-if="pendingProposals.length"
            class="bg-brand-red text-white text-xs px-2 py-1 rounded-full">
            {{ pendingProposals.length }}
          </span>
        </div>
        <ProposalCard v-for="p in pendingProposals" :key="p.id" :proposal="p" @update="refreshProposals" />
        <p v-if="!pendingProposals.length" class="text-gray-500 text-sm">Aucune nouvelle proposition.</p>
      </div>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AdminLayout from '@/components/admin/AdminLayout.vue'
import ProposalCard from '@/components/admin/ProposalCard.vue'
import { supabase } from '@/lib/supabase'

const pendingProposals = ref([])
const chartCanvas = ref(null)

const stats = ref([
  { label: 'Véhicules disponibles', value: '—', trend: 'Chargement...' },
  { label: 'Propositions en attente', value: '—', trend: 'Chargement...' },
  { label: 'Ventes ce mois', value: '—', trend: 'Chargement...' },
  { label: 'Total véhicules vendus', value: '—', trend: 'Chargement...' },
])

const refreshProposals = async () => {
  const { data } = await supabase
    .from('proposals')
    .select('*')
    .eq('status', 'pending')
    .order('created_at', { ascending: false })
  pendingProposals.value = data || []
}

const loadStats = async () => {
  const [{ count: available }, { count: proposals }, { count: sold }] = await Promise.all([
    supabase.from('cars').select('*', { count: 'exact', head: true }).eq('status', 'available'),
    supabase.from('proposals').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('cars').select('*', { count: 'exact', head: true }).eq('status', 'sold'),
  ])
  stats.value[0].value = available ?? '—'
  stats.value[1].value = proposals ?? '—'
  stats.value[3].value = sold ?? '—'
}

onMounted(async () => {
  await Promise.all([refreshProposals(), loadStats()])

  // Chart.js (loaded via CDN in index.html)
  if (window.Chart && chartCanvas.value) {
    new window.Chart(chartCanvas.value, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
        datasets: [{
          label: 'Ventes',
          data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          backgroundColor: '#C0162A',
          borderRadius: 6,
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color: '#888' }, grid: { color: '#ffffff10' } },
          y: { ticks: { color: '#888' }, grid: { color: '#ffffff10' }, beginAtZero: true }
        }
      }
    })
  }
})
</script>
