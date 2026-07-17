<template>
  <section class="min-h-screen bg-brand-black py-20 px-4">
    <div class="max-w-3xl mx-auto">
      <h1 class="font-serif text-white text-4xl mb-2">Proposer ma voiture</h1>
      <p class="text-gray-400 mb-10">Remplissez ce formulaire et notre équipe vous contactera rapidement.</p>

      <form @submit.prevent="submitProposal" class="space-y-6">

        <!-- Client Info -->
        <div class="bg-brand-gray rounded-xl p-6 border border-white/10">
          <h3 class="text-brand-gold font-sans text-sm uppercase tracking-wider mb-4">Vos coordonnées</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input v-model="form.clientName" required placeholder="Nom complet"
              class="bg-black/40 text-white border border-white/20 rounded-lg px-4 py-3 w-full" />
            <input v-model="form.clientPhone" required placeholder="Téléphone" type="tel"
              class="bg-black/40 text-white border border-white/20 rounded-lg px-4 py-3 w-full" />
            <input v-model="form.clientWhatsapp" placeholder="WhatsApp (si différent)" type="tel"
              class="bg-black/40 text-white border border-white/20 rounded-lg px-4 py-3 w-full" />
          </div>
        </div>

        <!-- Vehicle Info -->
        <div class="bg-brand-gray rounded-xl p-6 border border-white/10">
          <h3 class="text-brand-gold font-sans text-sm uppercase tracking-wider mb-4">Votre véhicule</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <input v-model="form.make" required placeholder="Marque (ex: Audi)"
              class="bg-black/40 text-white border border-white/20 rounded-lg px-4 py-3 w-full" />
            <input v-model="form.model" required placeholder="Modèle (ex: RS6)"
              class="bg-black/40 text-white border border-white/20 rounded-lg px-4 py-3 w-full" />
            <input v-model="form.year" required placeholder="Année" type="number" min="1990" :max="new Date().getFullYear()"
              class="bg-black/40 text-white border border-white/20 rounded-lg px-4 py-3 w-full" />
            <input v-model="form.mileage" placeholder="Kilométrage" type="number"
              class="bg-black/40 text-white border border-white/20 rounded-lg px-4 py-3 w-full" />
            <select v-model="form.fuelType"
              class="bg-black/40 text-white border border-white/20 rounded-lg px-4 py-3 w-full">
              <option value="">Carburant</option>
              <option>Essence</option><option>Diesel</option><option>Hybride</option><option>Électrique</option>
            </select>
            <input v-model="form.askingPrice" placeholder="Prix souhaité (DZD)" type="number"
              class="bg-black/40 text-white border border-white/20 rounded-lg px-4 py-3 w-full" />
          </div>
          <textarea v-model="form.description" rows="4" placeholder="Description de l'état du véhicule, options, historique..."
            class="bg-black/40 text-white border border-white/20 rounded-lg px-4 py-3 w-full mt-4" />
        </div>

        <!-- Photo Upload -->
        <div class="bg-brand-gray rounded-xl p-6 border border-white/10">
          <h3 class="text-brand-gold font-sans text-sm uppercase tracking-wider mb-4">Photos du véhicule</h3>
          <button type="button" @click="openUploadWidget"
            class="border-2 border-dashed border-white/30 rounded-xl p-8 w-full text-center hover:border-brand-gold transition group">
            <span class="text-4xl mb-2 block">📷</span>
            <span class="text-white group-hover:text-brand-gold transition">Ajouter des photos</span>
            <span class="text-gray-400 text-sm block mt-1">JPEG, PNG — max 5MB par image</span>
          </button>
          <!-- Preview grid -->
          <div class="grid grid-cols-3 md:grid-cols-5 gap-2 mt-4">
            <div v-for="(img, i) in uploadedImages" :key="i" class="relative aspect-square rounded-lg overflow-hidden">
              <img :src="getCarImageUrl(img, { width: 200, height: 200 })" class="w-full h-full object-cover" />
              <button @click="removeImage(i)" type="button"
                class="absolute top-1 right-1 bg-amber-600 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">×</button>
            </div>
          </div>
        </div>

        <!-- Submit -->
        <button type="submit" :disabled="submitting"
          class="w-full bg-brand-silver text-brand-black py-4 font-medium text-lg hover:bg-amber-700 transition rounded-lg disabled:opacity-50">
          {{ submitting ? 'Envoi en cours...' : 'Envoyer ma proposition' }}
        </button>
      </form>

      <!-- Success state -->
      <div v-if="submitted" class="text-center mt-12">
        <div class="text-6xl mb-4">✅</div>
        <h2 class="text-white font-serif text-2xl mb-2">Proposition envoyée !</h2>
        <p class="text-gray-400">Notre équipe vous contactera très prochainement.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { supabase } from '@/lib/supabase'
import { openCloudinaryWidget, getCarImageUrl } from '@/lib/cloudinary'

const form = ref({ clientName: '', clientPhone: '', clientWhatsapp: '', make: '', model: '',
  year: null, mileage: null, fuelType: '', askingPrice: null, description: '' })
const uploadedImages = ref([])
const submitting = ref(false)
const submitted = ref(false)

const openUploadWidget = () => {
  openCloudinaryWidget((publicId) => uploadedImages.value.push(publicId))
}
const removeImage = (i) => uploadedImages.value.splice(i, 1)

const submitProposal = async () => {
  submitting.value = true
  await supabase.from('proposals').insert({
    client_name: form.value.clientName,
    client_phone: form.value.clientPhone,
    client_whatsapp: form.value.clientWhatsapp || form.value.clientPhone,
    make: form.value.make, model: form.value.model, year: form.value.year,
    mileage: form.value.mileage, fuel_type: form.value.fuelType,
    asking_price: form.value.askingPrice, description: form.value.description,
    images: uploadedImages.value
  })
  submitting.value = false
  submitted.value = true
}
</script>
