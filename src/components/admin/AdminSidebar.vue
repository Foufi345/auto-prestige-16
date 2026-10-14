<template>
  <aside 
    :class="[
      'fixed md:static inset-y-0 left-0 z-50 w-64 bg-brand-gray border-r border-white/10 flex flex-col px-4 py-8 transition-transform duration-300',
      isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
    ]"
  >
    <div class="flex justify-between items-center mb-10">
      <div>
        <img src="/rais-cars-logo.png" alt="RAIS CARS Logo" class="h-8 w-auto object-contain mb-1">
        <p class="text-brand-muted text-xs mt-1">Administration</p>
      </div>
      <button @click="$emit('close')" class="md:hidden text-gray-400 hover:text-white p-1">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>

    <nav class="flex flex-col gap-1 flex-1">
      <router-link to="/admino139/dashboard" class="nav-link" @click="$emit('close')">📊 Tableau de bord</router-link>
      <router-link to="/admino139/cars" class="nav-link" @click="$emit('close')">🚗 Véhicules</router-link>
      <router-link to="/admino139/proposals" class="nav-link" @click="$emit('close')">📥 Propositions</router-link>
      <router-link to="/admino139/achats" class="nav-link" @click="$emit('close')">🤝 Achats</router-link>
      <router-link to="/admino139/ventes" class="nav-link" @click="$emit('close')">💰 Ventes</router-link>
      <router-link to="/admino139/analytics" class="nav-link" @click="$emit('close')">📈 Analytique</router-link>
    </nav>

    <button @click="logout" class="text-gray-400 hover:text-brand-silver text-sm transition mt-8 text-left">
      🚪 Déconnexion
    </button>
  </aside>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { supabase } from '@/lib/supabase'

defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

defineEmits(['close'])

const router = useRouter()
const logout = async () => {
  await supabase.auth.signOut()
  router.push('/admino139/login')
}
</script>

<style scoped>
.nav-link {
  @apply text-gray-400 px-4 py-2.5 rounded-lg text-sm hover:bg-white/5 hover:text-white transition;
}
.router-link-active {
  @apply bg-brand-red/10 text-white border-l-2 border-brand-red;
}
</style>
