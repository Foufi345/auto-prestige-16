<template>
  <div class="min-h-screen flex flex-col bg-brand-black text-brand-silver">
    <NavBar />
    <main class="flex-grow">
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import NavBar from './NavBar.vue'
import Footer from './Footer.vue'
</script>
