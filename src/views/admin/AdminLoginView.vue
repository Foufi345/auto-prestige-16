<template>
  <div class="min-h-screen bg-brand-black flex items-center justify-center px-4 relative overflow-hidden">

    <!-- Background decoration -->
    <div class="absolute top-0 left-0 w-full h-full pointer-events-none">
      <div class="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brand-red/5 blur-3xl" />
      <div class="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-brand-gold/5 blur-3xl" />
    </div>

    <!-- Login card -->
    <div class="relative z-10 w-full max-w-md">

      <!-- Brand header above card -->
      <div class="text-center mb-8">
        <p class="font-serif text-2xl text-white tracking-wide">
          AUTO <span class="text-brand-red">OUEST</span> PLUS 13
        </p>
        <div class="w-16 h-0.5 bg-brand-red mx-auto mt-3" />
      </div>

      <!-- Card -->
      <div class="bg-brand-gray border border-brand-border rounded-2xl p-8 md:p-10 shadow-2xl">

        <!-- Card header -->
        <div class="mb-8">
          <h1 class="font-serif text-white text-2xl mb-1">Accès administration</h1>
          <p class="font-sans text-gray-500 text-sm">Connectez-vous pour accéder au tableau de bord.</p>
        </div>

        <!-- Error alert -->
        <div
          v-if="errorMsg"
          class="bg-red-900/30 border border-red-800/60 text-red-300 font-sans text-sm px-4 py-3 rounded-lg mb-6 flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          {{ errorMsg }}
        </div>

        <!-- Form -->
        <form @submit.prevent="handleLogin" class="space-y-5">

          <div>
            <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
              Adresse e-mail
            </label>
            <input
              v-model="email"
              type="email"
              placeholder="admin@autoouestplus13.dz"
              required
              autocomplete="email"
              class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
            />
          </div>

          <div>
            <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
              Mot de passe
            </label>
            <div class="relative">
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="••••••••"
                required
                autocomplete="current-password"
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 pr-11 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors"
              >
                <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
              </button>
            </div>
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full bg-brand-red text-white font-sans font-medium text-sm py-3.5 rounded-lg hover:bg-red-800 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
          >
            <svg
              v-if="loading"
              class="animate-spin w-4 h-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            {{ loading ? 'Connexion en cours...' : 'Se connecter' }}
          </button>

        </form>

      </div>

      <!-- Back link -->
      <div class="text-center mt-6">
        <RouterLink
          to="/"
          class="font-sans text-gray-600 text-xs hover:text-gray-400 transition-colors inline-flex items-center gap-1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          Retour au site
        </RouterLink>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { supabase } from '../../lib/supabase.js'

const router       = useRouter()
const email        = ref('')
const password     = ref('')
const loading      = ref(false)
const errorMsg     = ref('')
const showPassword = ref(false)

onMounted(async () => {
  const { data: { session } } = await supabase.auth.getSession()
  if (session) router.push('/admin/dashboard')
})

async function handleLogin() {
  loading.value  = true
  errorMsg.value = ''
  const { error } = await supabase.auth.signInWithPassword({
    email:    email.value,
    password: password.value,
  })
  if (error) {
    errorMsg.value = 'Email ou mot de passe incorrect. Veuillez réessayer.'
    loading.value  = false
  } else {
    router.push('/admin/dashboard')
  }
}
</script>
