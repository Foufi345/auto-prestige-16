<template>
  <div class="bg-brand-black">
    <NavBar />

    <!-- HERO -->
    <section class="relative bg-brand-black pt-32 pb-16 px-4 md:px-8 lg:px-16 overflow-hidden">
      <div class="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-brand-silver/5 blur-3xl pointer-events-none" />
      <div class="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-brand-red/5 blur-3xl pointer-events-none" />
      <div class="relative z-10 max-w-2xl ltr:text-left rtl:text-right">
        <p class="font-sans text-gray-600 text-xs mb-4">
          {{ t('contact.breadcrumb_home') }} › {{ t('contact.breadcrumb_contact') }}
        </p>
        <p class="font-sans text-brand-red text-xs uppercase tracking-widest mb-3">
          {{ t('contact.tagline') }}
        </p>
        <h1 class="font-serif text-white text-4xl md:text-5xl leading-tight mb-4">
          {{ t('contact.title') }}
        </h1>
        <p class="font-sans text-gray-400 text-base md:text-lg">
          {{ t('contact.description') }}
        </p>
      </div>
    </section>
    <div class="border-b border-brand-border" />

    <!-- QUICK CONTACT CARDS -->
    <section class="bg-brand-black py-14 px-4 md:px-8 lg:px-16">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">

        <!-- WhatsApp -->
        <div class="bg-brand-gray border border-brand-border rounded-xl p-6 text-center hover:border-brand-red/60 transition-colors duration-300 group">
          <div class="w-14 h-14 rounded-full bg-wa-green/15 border border-wa-green/30 flex items-center justify-center mx-auto mb-4 group-hover:bg-wa-green/25 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.112 1.523 5.836L.057 23.855a.5.5 0 00.617.617l5.973-1.462A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.805 9.805 0 01-5.031-1.386l-.357-.212-3.717.91.929-3.618-.234-.375A9.805 9.805 0 012.182 12C2.182 6.568 6.568 2.182 12 2.182S21.818 6.568 21.818 12 17.432 21.818 12 21.818z"/></svg>
          </div>
          <h3 class="font-serif text-white text-lg mb-1">WhatsApp</h3>
          <p class="font-sans text-gray-400 text-sm mb-4">07 96 70 61 65</p>
          <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer"
            class="inline-block bg-wa-green text-white font-sans text-sm px-5 py-2.5 rounded-lg hover:bg-green-600 transition-colors">
            {{ t('contact.wa_send') }}
          </a>
        </div>

        <!-- Phone -->
        <div class="bg-brand-gray border border-brand-border rounded-xl p-6 text-center hover:border-brand-red/60 transition-colors duration-300 group">
          <div class="w-14 h-14 rounded-full bg-brand-silver/15 border border-brand-silver/30 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-silver/25 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C8A862" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .98h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
          </div>
          <h3 class="font-serif text-white text-lg mb-1">{{ t('about.info_phone_label') }}</h3>
          <p class="font-sans text-gray-400 text-sm mb-4">07 96 70 61 65</p>
          <a href="tel:0796706165"
            class="inline-block bg-brand-silver text-brand-black font-sans text-sm px-5 py-2.5 rounded-lg hover:bg-white transition-colors">
            {{ t('contact.phone_call') }}
          </a>
        </div>

        <!-- Instagram -->
        <div class="bg-brand-gray border border-brand-border rounded-xl p-6 text-center hover:border-brand-red/60 transition-colors duration-300 group">
          <div class="w-14 h-14 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-red/20 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </div>
          <h3 class="font-serif text-white text-lg mb-1">Instagram</h3>
          <p class="font-sans text-gray-400 text-sm mb-4">@raiscars</p>
          <a href="https://www.instagram.com/raiscars/" target="_blank" rel="noopener noreferrer"
            class="inline-block border border-brand-red text-brand-red font-sans text-sm px-5 py-2.5 rounded-lg hover:bg-brand-red hover:text-white transition-all">
            {{ t('contact.insta_view') }}
          </a>
        </div>
      </div>
    </section>

    <!-- FORM + INFO -->
    <section class="bg-[#060606] py-20 px-4 md:px-8 lg:px-16">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

        <!-- Form -->
        <div class="bg-brand-gray border border-brand-border rounded-xl p-6 md:p-8 ltr:text-left rtl:text-right">
          <p class="font-sans text-brand-red text-xs uppercase tracking-widest mb-2">{{ t('contact.form_tagline') }}</p>
          <h2 class="font-serif text-white text-2xl mb-6">{{ t('contact.form_title') }}</h2>

          <!-- Success state -->
          <div v-if="submitted" class="bg-green-900/20 border border-green-800/50 rounded-xl p-6 text-center">
            <p class="text-4xl mb-3">✅</p>
            <h3 class="font-serif text-white text-xl mb-2">{{ t('contact.success_title') }}</h3>
            <p class="font-sans text-gray-400 text-sm">{{ t('contact.success_text') }}</p>
            <button @click="resetForm" class="font-sans text-brand-red text-sm mt-4 hover:text-yellow-300 underline">
              {{ t('contact.send_another') }}
            </button>
          </div>

          <!-- Form -->
          <form v-else @submit.prevent="submitContact" class="space-y-5">
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">{{ t('contact.label_name') }}</label>
              <input v-model="form.name" type="text" :placeholder="t('contact.placeholder_name')" required maxlength="30" @paste.prevent
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-red transition-colors placeholder-gray-600" />
            </div>
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">{{ t('contact.label_phone') }}</label>
              <input v-model="form.phone" type="tel" :placeholder="t('contact.placeholder_phone')" required maxlength="10" @input="form.phone = form.phone.replace(/\D/g, '').slice(0, 10)" @paste.prevent
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-red transition-colors placeholder-gray-600" />
            </div>
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">{{ t('contact.label_subject') }}</label>
              <select v-model="form.subject"
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-red transition-colors">
                <option value="" disabled>{{ t('contact.placeholder_subject') }}</option>
                <option :value="t('contact.subject_opt1')">{{ t('contact.subject_opt1') }}</option>
                <option :value="t('contact.subject_opt2')">{{ t('contact.subject_opt2') }}</option>
                <option :value="t('contact.subject_opt3')">{{ t('contact.subject_opt3') }}</option>
                <option :value="t('contact.subject_opt4')">{{ t('contact.subject_opt4') }}</option>
              </select>
            </div>
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">{{ t('contact.label_message') }}</label>
              <textarea v-model="form.message" rows="5" :placeholder="t('contact.placeholder_message')" required maxlength="100" @paste.prevent
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-red transition-colors placeholder-gray-600 resize-none" />
            </div>
            <button type="submit" :disabled="submitting"
              class="w-full bg-brand-silver text-brand-black font-sans font-medium text-sm py-3.5 rounded-lg hover:bg-gray-400 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              <svg v-if="submitting" class="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              {{ submitting ? t('contact.submitting') : t('contact.submit') }}
            </button>
          </form>
        </div>

        <!-- Info -->
        <div class="space-y-4 ltr:text-left rtl:text-right">
          <p class="font-sans text-brand-red text-xs uppercase tracking-widest mb-1">{{ t('contact.info_tagline') }}</p>
          <h2 class="font-serif text-white text-2xl mb-4">{{ t('contact.info_title') }}</h2>

          <!-- Address -->
          <div class="bg-brand-gray border border-brand-border rounded-xl p-5 flex items-start gap-3">
            <div class="w-8 h-8 rounded-full bg-brand-gray border border-brand-border flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <div>
              <p class="font-sans text-white font-medium text-sm">{{ t('contact.address_title') }}</p>
              <p class="font-sans text-gray-500 text-sm mt-0.5">{{ t('contact.address_val') }}</p>
            </div>
          </div>

          <!-- Hours -->
          <div class="bg-brand-gray border border-brand-border rounded-xl p-5 flex items-start gap-3">
            <div class="w-8 h-8 rounded-full bg-brand-gray border border-brand-border flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <div class="flex-1">
              <p class="font-sans text-white font-medium text-sm mb-2">{{ t('contact.hours_title') }}</p>
              <div class="space-y-1">
                <div class="flex justify-between font-sans text-sm">
                  <span class="text-gray-500">{{ t('contact.hours_days') }}</span>
                  <span class="text-white">{{ t('contact.hours_time') }}</span>
                </div>
                <div class="flex justify-between font-sans text-sm">
                  <span class="text-gray-500">{{ t('contact.hours_sat') }}</span>
                  <span class="text-gray-600">{{ t('contact.hours_closed') }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Phones -->
          <div class="bg-brand-gray border border-brand-border rounded-xl p-5 flex items-start gap-3">
            <div class="w-8 h-8 rounded-full bg-brand-gray border border-brand-border flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .98h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
            </div>
            <div>
              <p class="font-sans text-white font-medium text-sm mb-1">{{ t('contact.phones_title') }}</p>
              <a href="tel:0796706165" class="block font-sans text-gray-400 text-sm hover:text-white transition-colors">07 96 70 61 65</a>
              <a href="tel:0781827375" class="block font-sans text-gray-400 text-sm hover:text-white transition-colors mt-0.5">07 81 82 73 75</a>
              <a href="tel:0781827675" class="block font-sans text-gray-400 text-sm hover:text-white transition-colors mt-0.5">07 81 82 76 75</a>
              <a href="tel:0563940788" class="block font-sans text-gray-400 text-sm hover:text-white transition-colors mt-0.5">05 63 94 07 88</a>
            </div>
          </div>

          <!-- WhatsApp banner -->
          <div class="bg-wa-green/10 border border-wa-green/30 rounded-xl p-5 flex items-center gap-4 flex-wrap">
            <div class="w-10 h-10 rounded-full bg-wa-green flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.112 1.523 5.836L.057 23.855a.5.5 0 00.617.617l5.973-1.462A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.805 9.805 0 01-5.031-1.386l-.357-.212-3.717.91.929-3.618-.234-.375A9.805 9.805 0 012.182 12C2.182 6.568 6.568 2.182 12 2.182S21.818 6.568 21.818 12 17.432 21.818 12 21.818z"/></svg>
            </div>
            <div class="flex-1 min-w-0">
              <p class="font-sans text-white font-medium text-sm">{{ t('contact.wa_card_title') }}</p>
              <p class="font-sans text-gray-400 text-xs mt-0.5">{{ t('contact.wa_card_sub') }}</p>
            </div>
            <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer"
              class="flex-shrink-0 bg-wa-green text-white font-sans text-xs px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
              {{ t('contact.wa_card_open') }}
            </a>
          </div>
        </div>
      </div>
    </section>

    <FooterSection />
    <WhatsAppButton />
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import NavBar from '../../components/ui/NavBar.vue'
import FooterSection from '../../components/ui/FooterSection.vue'
import WhatsAppButton from '../../components/ui/WhatsAppButton.vue'
import { supabase } from '../../lib/supabase.js'

const { t } = useI18n()

const form = reactive({ name: '', phone: '', subject: '', message: '' })
const submitting = ref(false)
const submitted  = ref(false)

const whatsappUrl = computed(() => {
  const message = t('whatsapp.message')
  return `https://wa.me/213796706165?text=${encodeURIComponent(message)}`
})

async function submitContact() {
  submitting.value = true
  try {
    await supabase.from('contact_messages').insert({
      client_name:  form.name,
      client_phone: form.phone,
      subject:      form.subject,
      message:      form.message,
    })
  } catch (e) {
    console.log('Contact form submission:', { ...form })
  }
  submitting.value = false
  submitted.value  = true
}

function resetForm() {
  form.name    = ''
  form.phone   = ''
  form.subject = ''
  form.message = ''
  submitted.value = false
}
</script>
