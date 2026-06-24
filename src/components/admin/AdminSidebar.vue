<template>
  <aside class="w-64 min-h-screen bg-brand-gray border-r border-white/10 flex flex-col px-4 py-8">
    <div class="mb-10">
      <p class="text-brand-gold font-serif text-xl">Auto Ouest Plus 13</p>
      <p class="text-gray-500 text-xs mt-1">Administration</p>
    </div>

    <nav class="flex flex-col gap-1 flex-1">
      <router-link to="/admin/dashboard" class="nav-link">📊 Tableau de bord</router-link>
      <router-link to="/admin/cars" class="nav-link">🚗 Véhicules</router-link>
      <router-link to="/admin/proposals" class="nav-link">📥 Propositions</router-link>
      <router-link to="/admin/analytics" class="nav-link">📈 Analytique</router-link>
    </nav>

    <button @click="logout" class="text-gray-400 hover:text-brand-red text-sm transition mt-8 text-left">
      🚪 Déconnexion
    </button>
  </aside>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { supabase } from '@/lib/supabase'

const router = useRouter()
const logout = async () => {
  await supabase.auth.signOut()
  router.push('/admin/login')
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
