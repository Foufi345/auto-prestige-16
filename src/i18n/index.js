import { createI18n } from 'vue-i18n'
import fr from './locales/fr.json'
import en from './locales/en.json'
import ar from './locales/ar.json'

export const i18n = createI18n({
  legacy: false, // Use Vue 3 Composition API
  locale: 'fr', // Default locale
  fallbackLocale: 'fr',
  messages: {
    fr,
    en,
    ar
  }
})

export default i18n
