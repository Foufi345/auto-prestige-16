<template>
  <section ref="statsSection" class="py-20 bg-brand-black border-t border-brand-gold/20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div v-for="(stat, index) in stats" :key="index">
          <div class="text-4xl md:text-5xl font-serif text-brand-gold mb-2 flex justify-center items-center">
            <span :ref="el => counters[index] = el">0</span>{{ stat.suffix }}
          </div>
          <div class="text-gray-400 text-sm uppercase tracking-widest">{{ stat.label }}</div>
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

const statsSection = ref(null)
const counters = ref([])

const stats = [
  { target: 500, suffix: '+', label: 'Véhicules Vendus' },
  { target: 15, suffix: '', label: 'Années d\'Expérience' },
  { target: 100, suffix: '%', label: 'Clients Satisfaits' },
  { target: 50, suffix: '+', label: 'Modèles en Stock' },
]

onMounted(() => {
  counters.value.forEach((counter, i) => {
    gsap.to(counter, {
      scrollTrigger: {
        trigger: statsSection.value,
        start: 'top 80%',
      },
      innerHTML: stats[i].target,
      duration: 2,
      ease: 'power2.out',
      snap: { innerHTML: 1 },
      onUpdate: function() {
        counter.innerHTML = Math.ceil(this.targets()[0].innerHTML)
      }
    })
  })
})
</script>
