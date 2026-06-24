<template>
  <RouterView v-slot="{ Component }">
    <Transition name="page" mode="out-in">
      <component :is="Component" />
    </Transition>
  </RouterView>
</template>

<script setup>
import { watch } from 'vue'
import { RouterView } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

watch(locale, (newLocale) => {
  document.documentElement.lang = newLocale
  document.documentElement.dir = newLocale === 'ar' ? 'rtl' : 'ltr'
}, { immediate: true })
</script>
