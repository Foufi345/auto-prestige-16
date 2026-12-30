<template>
  <div class="flex min-h-screen bg-brand-black relative">
    <!-- Mobile overlay -->
    <div v-if="isSidebarOpen" @click="isSidebarOpen = false" class="fixed inset-0 bg-black/50 z-40 md:hidden"></div>

    <!-- Sidebar -->
    <AdminSidebar :isOpen="isSidebarOpen" @close="isSidebarOpen = false" />

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-h-screen max-w-full overflow-hidden">
      <!-- Mobile Header -->
      <header class="md:hidden flex items-center justify-between p-4 border-b border-white/10 bg-brand-gray shrink-0">
        <img src="/rais-cars-logo.png" alt="RAIS CARS Logo" class="h-8 w-auto object-contain">
        <button @click="isSidebarOpen = true" class="text-gray-400 hover:text-white p-2 -mr-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </header>

      <main class="flex-1 p-4 md:p-8 overflow-y-auto w-full">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AdminSidebar from '@/components/admin/AdminSidebar.vue'

const isSidebarOpen = ref(false)
</script>
