<template>
  <AdminLayout>
    <div class="space-y-8">

      <!-- Stats Row -->
      <div class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <div v-for="stat in stats" :key="stat.label"
          class="bg-brand-gray border border-white/10 rounded-xl p-3">
          <p class="text-gray-400 text-xs uppercase tracking-wider">{{ stat.label }}</p>
          <p class="text-white text-2xl font-serif mt-1">{{ stat.value }}</p>
          <p class="text-brand-gold text-xs mt-1">{{ stat.trend }}</p>
        </div>
      </div>

      <!-- Sales vs Purchases Chart (Chart.js via CDN) -->
      <div class="bg-brand-gray border border-white/10 rounded-xl p-6">
        <h3 class="text-white font-serif text-lg mb-4">Ventes vs Achats (Année en cours)</h3>
        <canvas ref="chartCanvas" height="40"></canvas>
      </div>

      <!-- Recent Proposals Notifications -->
      <div class="bg-brand-gray border border-white/10 rounded-xl p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-white font-serif text-lg">Nouvelles propositions</h3>
          <span v-if="pendingProposals.length"
            class="bg-brand-silver text-brand-black text-xs px-2 py-1 rounded-full">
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
import Chart from 'chart.js/auto'

const pendingProposals = ref([])
const chartCanvas = ref(null)
let chartInstance = null

const stats = ref([
  { label: 'Véhicules disponibles', value: '—', trend: 'Chargement...' },
  { label: 'Propositions en attente', value: '—', trend: 'Chargement...' },
  { label: 'Achats ce mois', value: '—', trend: 'Chargement...' },
  { label: 'Total achats', value: '—', trend: 'Chargement...' },
  { label: 'Ventes ce mois', value: '—', trend: 'Chargement...' },
  { label: 'Total ventes', value: '—', trend: 'Chargement...' },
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
  const startOfMonth = new Date()
  startOfMonth.setDate(1)
  startOfMonth.setHours(0, 0, 0, 0)
  const startStr = startOfMonth.toISOString().split('T')[0]

  const [
    { count: available },
    { count: proposals },
    { count: purchasesThisMonth },
    { count: totalPurchases },
    { count: soldThisMonth },
    { count: totalSold }
  ] = await Promise.all([
    supabase.from('cars').select('*', { count: 'exact', head: true }).eq('status', 'available'),
    supabase.from('proposals').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('purchases').select('id', { count: 'exact', head: true }).gte('purchase_date', startStr),
    supabase.from('purchases').select('id', { count: 'exact', head: true }),
    supabase.from('sales').select('id', { count: 'exact', head: true }).gte('sale_date', startStr),
    supabase.from('sales').select('id', { count: 'exact', head: true })
  ])

  stats.value[0].value = available ?? '—'
  stats.value[0].trend = 'En stock'
  stats.value[1].value = proposals ?? '—'
  stats.value[1].trend = 'À traiter'
  stats.value[2].value = purchasesThisMonth ?? '—'
  stats.value[2].trend = 'Ce mois'
  stats.value[3].value = totalPurchases ?? '—'
  stats.value[3].trend = 'Historique total'
  stats.value[4].value = soldThisMonth ?? '—'
  stats.value[4].trend = 'Ce mois'
  stats.value[5].value = totalSold ?? '—'
  stats.value[5].trend = 'Historique total'
}

onMounted(async () => {
  await Promise.all([refreshProposals(), loadStats()])

  // Fetch sales and purchases data for the current year
  const currentYear = new Date().getFullYear()
  const [ { data: salesData }, { data: purchasesData } ] = await Promise.all([
    supabase
      .from('sales')
      .select('sale_date')
      .gte('sale_date', `${currentYear}-01-01`)
      .lte('sale_date', `${currentYear}-12-31`),
    supabase
      .from('purchases')
      .select('purchase_date')
      .gte('purchase_date', `${currentYear}-01-01`)
      .lte('purchase_date', `${currentYear}-12-31`)
  ])
    
  const monthlySales = Array(12).fill(0)
  const monthlyPurchases = Array(12).fill(0)

  if (salesData) {
    salesData.forEach(sale => {
      const date = new Date(sale.sale_date)
      monthlySales[date.getMonth()]++
    })
  }
  
  if (purchasesData) {
    purchasesData.forEach(purchase => {
      const date = new Date(purchase.purchase_date)
      monthlyPurchases[date.getMonth()]++
    })
  }

  // Render chart
  if (chartCanvas.value) {
    if (chartInstance) chartInstance.destroy()
    chartInstance = new Chart(chartCanvas.value, {
      type: 'line',
      data: {
        labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
        datasets: [
          {
            label: 'Ventes',
            data: monthlySales,
            borderColor: '#C8A862',
            backgroundColor: '#C8A86220',
            tension: 0.3,
            fill: true
          },
          {
            label: 'Achats',
            data: monthlyPurchases,
            borderColor: '#D4AF37', // Brand gold color
            backgroundColor: '#D4AF3720',
            tension: 0.3,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        plugins: { 
          legend: { 
            display: true,
            labels: { color: '#fff' }
          } 
        },
        scales: {
          x: { ticks: { color: '#888' }, grid: { color: '#ffffff10' } },
          y: { 
            ticks: { color: '#888', stepSize: 1 }, 
            grid: { color: '#ffffff10' }, 
            beginAtZero: true 
          }
        }
      }
    })
  }
})
</script>
