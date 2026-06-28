<template>
  <div class="bg-brand-black min-h-screen">
    <NavBar />

    <!-- Loading state -->
    <div v-if="loading" class="flex items-center justify-center h-screen">
      <div class="w-10 h-10 border-2 border-brand-red border-t-transparent rounded-full animate-spin"></div>
    </div>

    <div v-else-if="car" class="pt-32 pb-16 px-4 md:px-8 lg:px-16">
      <div class="max-w-7xl mx-auto">
        
        <div class="lg:grid lg:grid-cols-2 lg:gap-12 items-start ltr:text-left rtl:text-right">
          
          <!-- Left: Image Gallery -->
          <div class="relative w-full aspect-[4/3] lg:aspect-square max-h-[85vh] bg-brand-gray overflow-hidden select-none rounded-2xl border border-white/10"
            @touchstart="onTouchStart"
            @touchend="onTouchEnd">

            <!-- Images -->
            <div class="absolute inset-0 flex transition-transform duration-500 ease-out"
              :style="{ transform: `translateX(-${currentImage * 100}%)` }">
              <div
                v-for="(img, i) in car.images"
                :key="i"
                class="relative w-full h-full flex-shrink-0 flex items-center justify-center overflow-hidden bg-brand-black"
              >
                <!-- Blurred background for modern look -->
                <img 
                  :src="getCarImageUrl(img, { width: 400, height: 300 })" 
                  class="absolute inset-0 w-full h-full object-cover blur-3xl opacity-30 scale-110"
                  alt=""
                />
                <!-- Crisp constrained image -->
                <img
                  :src="getCarImageUrl(img, { width: 1600, height: 1600 })"
                  class="relative z-10 w-full h-full object-contain max-w-5xl p-3 md:p-8 lg:p-3 drop-shadow-2xl"
                  :alt="car.make + ' ' + car.model"
                />
              </div>
              <!-- Fallback if no images -->
              <div v-if="!car.images?.length" class="w-full h-full flex-shrink-0 flex items-center justify-center text-gray-600 text-6xl">🚗</div>
            </div>

            <!-- Gradient overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent pointer-events-none" />

            <!-- Nav arrows (desktop) -->
            <button v-if="car.images?.length > 1" @click="prevImage"
              class="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white w-10 h-10 rounded-full flex items-center justify-center transition hidden md:flex z-20">
              ‹
            </button>
            <button v-if="car.images?.length > 1" @click="nextImage"
              class="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white w-10 h-10 rounded-full flex items-center justify-center transition hidden md:flex z-20">
              ›
            </button>

            <!-- Dot indicators -->
            <div v-if="car.images?.length > 1" class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              <button v-for="(_, i) in car.images" :key="i" @click="currentImage = i"
                class="w-2 h-2 rounded-full transition-all"
                :class="currentImage === i ? 'bg-brand-gold w-6' : 'bg-white/40'" />
            </div>

            <!-- Image counter -->
            <div class="absolute top-4 right-4 bg-black/60 text-white text-xs px-3 py-1 rounded-full z-20">
              {{ currentImage + 1 }} / {{ car.images?.length || 1 }}
            </div>
          </div>

          <!-- Right: Details -->
          <div class="mt-10 lg:mt-0 space-y-8">
            <!-- Title + Price -->
            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <p class="text-brand-gold text-sm uppercase tracking-widest font-sans mb-1">
                  {{ car.condition === 'new' ? 'Neuf' : 'Occasion' }} · {{ car.body_type }}
                </p>
                <h1 class="font-serif text-white text-3xl md:text-4xl">
                  {{ car.make }} {{ car.model }}
                </h1>
                <p class="text-gray-400 text-lg mt-1">{{ car.year }}</p>
              </div>
              <div class="ltr:sm:text-right rtl:sm:text-left">
                <p class="text-brand-red font-serif text-3xl md:text-4xl whitespace-nowrap">
                  {{ Number(car.price).toLocaleString('fr-DZ') }}
                </p>
                <p class="text-gray-400 text-sm">DZD</p>
              </div>
            </div>

            <!-- CTA Box (Desktop & Tablet) -->
            <div class="bg-brand-gray border border-white/10 rounded-xl p-6 space-y-4 hidden md:block">
              <a :href="whatsappLink" target="_blank"
                class="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-medium transition w-full">
                💬 Contacter sur WhatsApp
              </a>

              <a :href="`tel:0770676795`"
                class="flex items-center justify-center gap-2 border border-white/20 hover:border-brand-gold text-white py-3 rounded-lg font-medium transition w-full">
                📞 Appeler maintenant
              </a>

              <router-link to="/sell"
                class="flex items-center justify-center gap-2 border border-brand-gold/40 text-brand-gold hover:bg-brand-gold hover:text-black py-3 rounded-lg font-medium transition w-full text-sm">
                🚗 Proposer votre véhicule
              </router-link>
            </div>

            <!-- Specs Grid -->
            <div class="bg-brand-gray rounded-xl p-6 border border-white/10">
              <h2 class="text-brand-gold text-xs uppercase tracking-widest font-sans mb-4">Caractéristiques</h2>
              <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div v-for="spec in specs" :key="spec.label" class="space-y-1">
                  <p class="text-gray-500 text-xs uppercase tracking-wide">{{ spec.label }}</p>
                  <p class="text-white font-medium">{{ spec.value || '—' }}</p>
                </div>
              </div>
            </div>

            <!-- Description -->
            <div v-if="car.description" class="bg-brand-gray rounded-xl p-6 border border-white/10">
              <h2 class="text-brand-gold text-xs uppercase tracking-widest font-sans mb-4">Description</h2>
              <p class="text-gray-300 leading-relaxed whitespace-pre-line">{{ car.description }}</p>
            </div>

            <!-- Share button -->
            <div class="flex items-center gap-3">
              <button @click="shareVehicle"
                class="flex items-center gap-2 border border-white/20 text-gray-300 hover:border-brand-gold hover:text-brand-gold px-4 py-2 rounded-lg text-sm transition">
                🔗 Partager ce véhicule
              </button>
              <span v-if="shareCopied" class="text-brand-gold text-sm">Lien copié !</span>
            </div>
          </div>
        </div>

        <!-- Similar vehicles -->
        <div v-if="similarCars.length" class="mt-16">
          <h2 class="font-serif text-white text-2xl mb-6">Véhicules similaires</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="similar in similarCars" :key="similar.id"
              class="bg-brand-gray border border-white/10 rounded-xl overflow-hidden hover:border-brand-gold/40 transition group cursor-pointer"
              @click="$router.push(`/cars/${similar.id}`)">
              <div class="h-48 overflow-hidden">
                <img v-if="similar.images?.length"
                  :src="getCarImageUrl(similar.images[0], { width: 600, height: 400 })"
                  class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div v-else class="w-full h-full flex items-center justify-center text-gray-600 text-4xl bg-brand-black/40">🚗</div>
              </div>
              <div class="p-4">
                <p class="text-white font-medium">{{ similar.make }} {{ similar.model }}</p>
                <p class="text-gray-400 text-sm">{{ similar.year }} · {{ similar.mileage?.toLocaleString() }} km</p>
                <p class="text-brand-red font-serif text-lg mt-1">{{ Number(similar.price).toLocaleString('fr-DZ') }} DZD</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile sticky CTA bar -->
      <div class="fixed bottom-0 left-0 right-0 z-40 bg-brand-black/95 backdrop-blur border-t border-white/10 px-4 py-3 flex gap-3 md:hidden">
        <a :href="whatsappLink" target="_blank"
          class="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-lg font-medium text-sm">
          💬 WhatsApp
        </a>
        <a href="tel:0770676795"
          class="flex-1 flex items-center justify-center gap-2 border border-white/20 text-white py-3 rounded-lg font-medium text-sm">
          📞 Appeler
        </a>
      </div>

    </div>

    <!-- Not found -->
    <div v-else class="flex items-center justify-center h-screen">
      <p class="text-gray-400">Véhicule introuvable.</p>
    </div>

    <FooterSection />
    <WhatsAppButton />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { supabase } from '@/lib/supabase'
import { getCarImageUrl } from '@/lib/cloudinary'
import NavBar from '@/components/ui/NavBar.vue'
import WhatsAppButton from '@/components/ui/WhatsAppButton.vue'
import FooterSection from '@/components/ui/FooterSection.vue'

const route = useRoute()
const car = ref(null)
const loading = ref(true)
const currentImage = ref(0)
const shareCopied = ref(false)
const similarCars = ref([])

// Touch swipe state
let touchStartX = 0
const onTouchStart = (e) => { touchStartX = e.touches[0].clientX }
const onTouchEnd = (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX
  if (Math.abs(diff) > 50) {
    if (diff > 0) nextImage()
    else prevImage()
  }
}

const nextImage = () => {
  if (car.value?.images?.length) {
    currentImage.value = (currentImage.value + 1) % car.value.images.length
  }
}
const prevImage = () => {
  if (car.value?.images?.length) {
    currentImage.value = (currentImage.value - 1 + car.value.images.length) % car.value.images.length
  }
}

const specs = computed(() => [
  { label: 'Kilométrage', value: car.value?.mileage ? `${car.value.mileage.toLocaleString()} km` : null },
  { label: 'Carburant', value: car.value?.fuel_type },
  { label: 'Transmission', value: car.value?.transmission },
  { label: 'Carrosserie', value: car.value?.body_type },
  { label: 'Couleur', value: car.value?.color },
  { label: 'État', value: car.value?.condition === 'new' ? 'Neuf' : 'Occasion' },
])

const whatsappLink = computed(() => {
  const msg = encodeURIComponent(
    `Bonjour Auto Ouest Plus 13, je suis intéressé(e) par le ${car.value?.make} ${car.value?.model} ${car.value?.year} à ${Number(car.value?.price).toLocaleString('fr-DZ')} DZD.`
  )
  return `https://wa.me/213770312951?text=${msg}`
})

const shareVehicle = async () => {
  const url = window.location.href
  if (navigator.share) {
    await navigator.share({ title: `${car.value.make} ${car.value.model} ${car.value.year}`, url })
  } else {
    await navigator.clipboard.writeText(url)
    shareCopied.value = true
    setTimeout(() => shareCopied.value = false, 2500)
  }
}

const fetchCar = async () => {
  const { data } = await supabase
    .from('cars')
    .select('id, make, model, year, price, mileage, fuel_type, transmission, body_type, color, condition, description, images, featured')
    // Note: admin_notes is NOT selected here — RLS prevents unauthenticated access anyway
    .eq('id', route.params.id)
    .single()
  car.value = data
}

const fetchSimilarCars = async () => {
  if (!car.value) return
  const { data } = await supabase
    .from('cars')
    .select('id, make, model, year, price, mileage, images')
    .eq('status', 'available')
    .eq('body_type', car.value.body_type)
    .neq('id', car.value.id)
    .limit(3)
  similarCars.value = data || []
}

onMounted(async () => {
  await fetchCar()
  await fetchSimilarCars()
  loading.value = false
})
</script>
