<template>
  <AdminLayout>
    <template #title>
      <span class="font-sans text-white font-medium text-base">Analytiques</span>
    </template>

    <!-- Header -->
    <div class="mb-6">
      <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-1">STATISTIQUES</p>
      <h1 class="font-serif text-white text-2xl">Analytiques & ventes</h1>
    </div>

    <!-- KPIs -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

      <div class="bg-brand-gray border border-brand-border rounded-xl p-5 border-l-4 border-l-brand-gold">
        <p class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-2">Chiffre d'affaires</p>
        <p class="font-serif text-white text-2xl font-bold">{{ fmtRevenue(totalRevenue) }}</p>
        <p class="font-sans text-gray-600 text-xs mt-1">Cumulé total</p>
      </div>

      <div class="bg-brand-gray border border-brand-border rounded-xl p-5 border-l-4 border-l-brand-red">
        <p class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-2">Véhicules vendus</p>
        <p class="font-serif text-white text-2xl font-bold">{{ allSales.length }}</p>
        <p class="font-sans text-gray-600 text-xs mt-1">Au total</p>
      </div>

      <div class="bg-brand-gray border border-brand-border rounded-xl p-5 border-l-4 border-l-green-500">
        <p class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-2">Prix moyen</p>
        <p class="font-serif text-white text-2xl font-bold">{{ fmtRevenue(avgPrice) }}</p>
        <p class="font-sans text-gray-600 text-xs mt-1">Par véhicule</p>
      </div>

      <div class="bg-brand-gray border border-brand-border rounded-xl p-5 border-l-4 border-l-blue-500">
        <p class="font-sans text-gray-500 text-xs uppercase tracking-wider mb-2">Taux d'acceptation</p>
        <p class="font-serif text-white text-2xl font-bold">{{ acceptRate }}%</p>
        <p class="font-sans text-gray-600 text-xs mt-1">Propositions</p>
      </div>

    </div>

    <!-- Full year bar chart -->
    <div class="bg-brand-gray border border-brand-border rounded-xl p-6 mb-6">
      <div class="flex items-center justify-between mb-6">
        <div>
          <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-1">VENTES</p>
          <h2 class="font-serif text-white text-lg">Ventes mensuelles {{ currentYear }}</h2>
        </div>
      </div>
      <div class="flex items-end gap-1 h-32">
        <div
          v-for="(m, i) in fullYearData" :key="i"
          class="flex-1 flex flex-col items-center gap-1.5"
        >
          <span class="font-sans text-gray-600 text-xs">{{ m.count || '' }}</span>
          <div
            class="w-full rounded-t-sm transition-all duration-500"
            :class="m.isCurrent ? 'bg-brand-gold' : 'bg-brand-red/50 hover:bg-brand-red'"
            :style="{ height: barH(m.count) + '%', minHeight: '4px' }"
          />
          <span class="font-sans text-gray-600 text-xs">{{ m.name }}</span>
        </div>
      </div>
    </div>

    <!-- Bottom row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">

      <!-- Top makes -->
      <div class="bg-brand-gray border border-brand-border rounded-xl p-6">
        <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-1">RÉPARTITION</p>
        <h2 class="font-serif text-white text-lg mb-5">Top marques vendues</h2>

        <div v-if="topMakes.length === 0"
          class="font-sans text-gray-600 text-sm py-6 text-center">
          Aucune vente enregistrée pour le moment.
        </div>

        <div v-else class="space-y-3">
          <div v-for="item in topMakes" :key="item.make" class="flex items-center gap-3">
            <span class="font-sans text-gray-400 text-sm w-20 flex-shrink-0 truncate">
              {{ item.make }}
            </span>
            <div class="flex-1 bg-brand-input rounded-full h-2 overflow-hidden">
              <div
                class="h-full bg-brand-red rounded-full transition-all duration-700"
                :style="{ width: (item.count / topMakes[0].count * 100) + '%' }"
              />
            </div>
            <span class="font-sans text-white text-sm font-medium w-5 text-right flex-shrink-0">
              {{ item.count }}
            </span>
          </div>
        </div>
      </div>

      <!-- Recent sales -->
      <div class="bg-brand-gray border border-brand-border rounded-xl p-6">
        <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-1">HISTORIQUE</p>
        <h2 class="font-serif text-white text-lg mb-5">Dernières ventes</h2>

        <div v-if="recentSales.length === 0"
          class="font-sans text-gray-600 text-sm py-6 text-center">
          Aucune vente enregistrée pour le moment.
        </div>

        <div
          v-for="sale in recentSales" :key="sale.id"
          class="flex items-center justify-between py-3 border-b border-brand-border last:border-0 gap-3"
        >
          <div class="min-w-0">
            <p class="font-sans text-white text-sm truncate">
              {{ sale.cars?.make }} {{ sale.cars?.model }} {{ sale.cars?.year }}
            </p>
            <p class="font-sans text-gray-600 text-xs mt-0.5">{{ fmtDate(sale.sale_date) }}</p>
          </div>
          <span class="font-sans text-brand-gold text-sm font-semibold flex-shrink-0">
            {{ fmtRevenue(sale.sale_price) }}
          </span>
        </div>
      </div>

    </div>

  </AdminLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import AdminLayout from '../../components/admin/AdminLayout.vue'
import { supabase } from '../../lib/supabase.js'

const allSales    = ref([])
const recentSales = ref([])
const topMakes    = ref([])
const fullYearData = ref([])
const acceptRate  = ref(0)
const loading     = ref(true)
const currentYear = new Date().getFullYear()

const totalRevenue = computed(() =>
  allSales.value.reduce((s, r) => s + (r.sale_price || 0), 0)
)
const avgPrice = computed(() =>
  allSales.value.length ? Math.round(totalRevenue.value / allSales.value.length) : 0
)

onMounted(async () => {
  const [salesRes, propsRes] = await Promise.all([
    supabase
      .from('sales')
      .select('id, sale_price, sale_date, cars(make, model, year)')
      .order('sale_date', { ascending: false }),
    supabase.from('proposals').select('id, status'),
  ])

  allSales.value    = salesRes.data || []
  recentSales.value = allSales.value.slice(0, 8)

  // Accept rate
  const props    = propsRes.data || []
  const accepted = props.filter(p => p.status === 'accepted').length
  acceptRate.value = props.length ? Math.round((accepted / props.length) * 100) : 0

  // Top makes
  const makeCount = {}
  allSales.value.forEach(s => {
    const m = s.cars?.make || 'Inconnu'
    makeCount[m] = (makeCount[m] || 0) + 1
  })
  topMakes.value = Object.entries(makeCount)
    .map(([make, count]) => ({ make, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6)

  // Full year chart
  const months = ['Jan','Fév','Mar','Avr','Mai','Juin','Juil','Aoû','Sep','Oct','Nov','Déc']
  const counts = {}
  allSales.value.forEach(s => {
    const d = new Date(s.sale_date)
    if (d.getFullYear() === currentYear) {
      counts[d.getMonth()] = (counts[d.getMonth()] || 0) + 1
    }
  })
  const curMonth = new Date().getMonth()
  fullYearData.value = months.map((name, i) => ({
    name,
    count: counts[i] || 0,
    isCurrent: i === curMonth,
  }))

  loading.value = false
})

function barH(count) {
  const max = Math.max(...fullYearData.value.map(m => m.count), 1)
  return Math.max((count / max) * 100, 4)
}
function fmtRevenue(v) {
  if (!v) return '0 DZD'
  if (v >= 1_000_000_000) return (v / 1_000_000_000).toFixed(1) + ' Mrd'
  if (v >= 1_000_000)     return (v / 1_000_000).toFixed(0) + ' M DZD'
  return new Intl.NumberFormat('fr-DZ').format(v) + ' DZD'
}
function fmtDate(d) {
  return new Date(d).toLocaleDateString('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric',
  })
}
</script>
