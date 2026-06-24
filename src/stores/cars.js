import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { supabase } from '@/lib/supabase'

export const useCarsStore = defineStore('cars', () => {
  const allCars = ref([])
  const filters = ref({
    make: '', model: '', yearMin: null, yearMax: null,
    fuelType: '', bodyType: '', priceMax: null, condition: ''
  })

  const fetchCars = async () => {
    const { data } = await supabase
      .from('cars')
      .select('id, make, model, year, price, mileage, fuel_type, body_type, color, condition, status, images, featured')
      .eq('status', 'available')
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false })
    allCars.value = data || []
  }

  const filteredCars = computed(() => {
    return allCars.value.filter(car => {
      const f = filters.value
      if (f.make && car.make !== f.make) return false
      if (f.model && car.model !== f.model) return false
      if (f.fuelType && car.fuel_type !== f.fuelType) return false
      if (f.bodyType && car.body_type !== f.bodyType) return false
      if (f.yearMin && car.year < f.yearMin) return false
      if (f.yearMax && car.year > f.yearMax) return false
      if (f.priceMax && car.price > f.priceMax) return false
      return true
    })
  })

  const availableMakes = computed(() => [...new Set(allCars.value.map(c => c.make))].sort())
  const availableModels = computed(() => {
    if (!filters.value.make) return []
    return [...new Set(allCars.value.filter(c => c.make === filters.value.make).map(c => c.model))].sort()
  })

  const resetFilters = () => {
    filters.value = { make: '', model: '', yearMin: null, yearMax: null, fuelType: '', bodyType: '', priceMax: null, condition: '' }
  }

  return { allCars, filters, filteredCars, availableMakes, availableModels, fetchCars, resetFilters }
})
