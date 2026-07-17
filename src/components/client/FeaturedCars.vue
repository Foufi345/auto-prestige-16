<template>
  <section class="py-24 bg-brand-gray border-t border-white/5">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-end mb-12">
        <div>
          <h2 class="text-brand-gold text-sm font-bold tracking-widest uppercase mb-2">Sélection</h2>
          <h3 class="text-4xl font-serif text-white uppercase">Véhicules en vedette</h3>
        </div>
        <router-link to="/inventory" class="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider flex items-center gap-2">
          Voir tout <span aria-hidden="true">&rarr;</span>
        </router-link>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div v-for="(car, i) in featuredCars" :key="i" ref="carCards" class="car-card opacity-0 translate-y-12 bg-brand-black border border-white/5 group cursor-pointer overflow-hidden rounded-sm">
          <div class="aspect-w-16 aspect-h-10 bg-gray-900 relative overflow-hidden">
            <img :src="car.image" :alt="car.name" class="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-700" />
            <div class="absolute top-4 right-4 bg-brand-silver text-brand-black text-xs font-bold px-3 py-1 uppercase tracking-wider">
              Nouveau
            </div>
          </div>
          <div class="p-6">
            <h4 class="text-white font-serif text-xl mb-1">{{ car.name }}</h4>
            <p class="text-gray-500 text-sm mb-4">{{ car.specs }}</p>
            <div class="flex justify-between items-center border-t border-white/10 pt-4">
              <span class="text-brand-gold font-bold">{{ car.price }}</span>
              <span class="text-white text-sm hover:text-brand-gold transition-colors">Détails &rarr;</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const carCards = ref([])

// Mock data
const featuredCars = ref([
  { name: 'Mercedes-Benz Classe G', specs: '2023 • 5.000 km • Essence', price: 'Sur demande', image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=800' },
  { name: 'Range Rover Sport', specs: '2024 • 0 km • Hybride', price: 'Sur demande', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=800' },
  { name: 'Porsche 911 Carrera', specs: '2022 • 12.000 km • Essence', price: 'Sur demande', image: 'https://images.unsplash.com/photo-1503376712341-ea4027787383?auto=format&fit=crop&q=80&w=800' },
])

onMounted(() => {
  gsap.to(carCards.value, {
    scrollTrigger: {
      trigger: carCards.value[0],
      start: 'top 85%',
    },
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
  })
})
</script>
