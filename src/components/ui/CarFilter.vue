<template>
  <div class="bg-brand-gray border border-white/10 rounded-xl p-6">
    <h3 class="text-white font-serif text-lg mb-4">Filtrer les véhicules</h3>

    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">

      <!-- Year Range -->
      <div class="col-span-2 md:col-span-1">
        <label class="text-gray-400 text-xs mb-1 block">ANNÉE</label>
        <div class="flex gap-2">
          <input v-model="filters.yearMin" type="number" placeholder="De"
            class="bg-black/40 text-white border border-white/20 rounded px-2 py-2 text-sm w-full" />
          <input v-model="filters.yearMax" type="number" placeholder="À"
            class="bg-black/40 text-white border border-white/20 rounded px-2 py-2 text-sm w-full" />
        </div>
      </div>

      <!-- Make -->
      <div>
        <label class="text-gray-400 text-xs mb-1 block">MARQUE</label>
        <select v-model="filters.make"
          class="bg-black/40 text-white border border-white/20 rounded px-2 py-2 text-sm w-full">
          <option value="">Toutes</option>
          <option v-for="make in availableMakes" :key="make">{{ make }}</option>
        </select>
      </div>

      <!-- Model (depends on make) -->
      <div>
        <label class="text-gray-400 text-xs mb-1 block">MODÈLE</label>
        <select v-model="filters.model"
          class="bg-black/40 text-white border border-white/20 rounded px-2 py-2 text-sm w-full"
          :disabled="!filters.make">
          <option value="">Tous</option>
          <option v-for="model in availableModels" :key="model">{{ model }}</option>
        </select>
      </div>

      <!-- Fuel Type -->
      <div>
        <label class="text-gray-400 text-xs mb-1 block">CARBURANT</label>
        <select v-model="filters.fuelType"
          class="bg-black/40 text-white border border-white/20 rounded px-2 py-2 text-sm w-full">
          <option value="">Tous</option>
          <option>Essence</option><option>Diesel</option>
          <option>Hybride</option><option>Électrique</option>
        </select>
      </div>

      <!-- Price Range -->
      <div>
        <label class="text-gray-400 text-xs mb-1 block">PRIX MAX (DZD)</label>
        <input v-model="filters.priceMax" type="number" placeholder="Ex: 5000000"
          class="bg-black/40 text-white border border-white/20 rounded px-2 py-2 text-sm w-full" />
      </div>

      <!-- Body Type -->
      <div>
        <label class="text-gray-400 text-xs mb-1 block">CARROSSERIE</label>
        <select v-model="filters.bodyType"
          class="bg-black/40 text-white border border-white/20 rounded px-2 py-2 text-sm w-full">
          <option value="">Tous</option>
          <option>Citadine</option><option>Compacte</option>
          <option>Berline</option><option>SUV / Crossover</option><option>Break</option><option>Coupé</option>
          <option>Cabriolet</option>
          <option>Monospace / Famille</option>
          <option>Pick-up</option><option>Utilitaire</option>
        </select>
      </div>
    </div>

    <!-- Active filters + reset -->
    <div class="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
      <span class="text-gray-400 text-sm">{{ filteredCount }} véhicule(s) trouvé(s)</span>
      <button @click="resetFilters" class="text-brand-silver text-sm hover:text-gray-400 transition">
        Réinitialiser les filtres
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCarsStore } from '@/stores/cars'
import { storeToRefs } from 'pinia'

const store = useCarsStore()
const { filters, filteredCars, availableMakes, availableModels } = storeToRefs(store)
const filteredCount = computed(() => filteredCars.value.length)

const resetFilters = () => store.resetFilters()
</script>
