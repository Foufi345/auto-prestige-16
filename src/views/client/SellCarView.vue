<template>
  <div class="bg-brand-black">
    <NavBar />

    <!-- HERO HEADER -->
    <section class="relative bg-brand-black pt-32 pb-16 px-4 md:px-8 lg:px-16 overflow-hidden">
      <div class="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-brand-red/5 blur-3xl pointer-events-none" />
      <div class="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-brand-gold/5 blur-3xl pointer-events-none" />
      <div class="relative z-10 max-w-2xl ltr:text-left rtl:text-right">
        <p class="font-sans text-gray-600 text-xs mb-4">{{ t('sell_page.breadcrumb') }}</p>
        <p class="font-sans text-brand-gold text-xs uppercase tracking-widest mb-3">{{ t('sell_page.tagline') }}</p>
        <h1 class="font-serif text-white text-4xl md:text-5xl leading-tight mb-4">
          {{ t('sell_page.title') }}
        </h1>
        <p class="font-sans text-gray-400 text-base md:text-lg">
          {{ t('sell_page.description') }}
        </p>
      </div>
    </section>
    <div class="border-b border-brand-border" />

    <!-- GUARANTEES ROW -->
    <section class="bg-[#060606] py-8 px-4 md:px-8 lg:px-16">
      <div class="max-w-3xl mx-auto flex flex-col sm:flex-row gap-4">
        <div v-for="g in guarantees" :key="g.text"
          class="flex items-center gap-3 flex-1">
          <div class="w-8 h-8 rounded-full bg-brand-red/15 border border-brand-red/30 flex items-center justify-center flex-shrink-0">
            <span v-html="g.icon" />
          </div>
          <span class="font-sans text-gray-400 text-sm">{{ g.text }}</span>
        </div>
      </div>
    </section>

    <!-- SUCCESS STATE -->
    <section v-if="submitted" class="py-24 px-4 text-center">
      <div class="max-w-md mx-auto">
        <div class="w-20 h-20 rounded-full bg-green-900/30 border border-green-700/50 flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24"
            fill="none" stroke="#22c55e" stroke-width="2.5"
            stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h2 class="font-serif text-white text-3xl mb-3">{{ t('sell_page.success_title') }}</h2>
        <p class="font-sans text-gray-400 text-base mb-8">
          {{ t('sell_page.success_text', { name: form.clientName, make: form.make, model: form.model, year: form.year }) }}
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            @click="resetForm"
            class="border border-brand-border text-gray-400 font-sans text-sm px-6 py-3 rounded-lg hover:text-white hover:border-gray-500 transition-colors"
          >
            {{ t('sell_page.submit_another') }}
          </button>
          <RouterLink
            to="/inventaire"
            class="bg-brand-red text-white font-sans text-sm px-6 py-3 rounded-lg hover:bg-red-800 transition-colors text-center"
          >
            {{ t('sell_page.view_inventory') }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- FORM -->
    <section v-else class="py-16 px-4 md:px-8 lg:px-16">
      <div class="max-w-3xl mx-auto">

        <!-- Step indicator -->
        <div class="flex items-center mb-10">
          <div v-for="(step, i) in steps" :key="i" class="flex items-center flex-1 last:flex-none">
            <div class="flex items-center gap-2">
              <div
                class="w-7 h-7 rounded-full flex items-center justify-center font-sans text-xs font-bold flex-shrink-0 border"
                :class="i <= currentStep
                  ? 'bg-brand-red border-brand-red text-white'
                  : 'bg-transparent border-brand-border text-gray-600'"
              >
                {{ i + 1 }}
              </div>
              <span
                class="font-sans text-xs hidden sm:block"
                :class="i <= currentStep ? 'text-white' : 'text-gray-600'"
              >
                {{ step }}
              </span>
            </div>
            <div v-if="i < steps.length - 1"
              class="flex-1 h-px mx-3"
              :class="i < currentStep ? 'bg-brand-red' : 'bg-brand-border'"
            />
          </div>
        </div>

        <!-- BLOCK A: Vos coordonnées -->
        <div class="bg-brand-gray border border-brand-border rounded-xl p-6 mb-5 ltr:text-left rtl:text-right">
          <div class="flex items-center gap-2 mb-5">
            <div class="w-6 h-6 rounded-full bg-brand-red flex items-center justify-center flex-shrink-0">
              <span class="font-sans text-white text-xs font-bold">1</span>
            </div>
            <p class="font-sans text-brand-gold text-xs uppercase tracking-widest">{{ t('sell_page.step1').toUpperCase() }}</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                {{ t('sell_page.label_name') }}
              </label>
              <input
                v-model="form.clientName"
                type="text"
                :placeholder="t('sell_page.placeholder_name')"
                required
                maxlength="30"
                @paste.prevent
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
              />
            </div>
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                {{ t('sell_page.label_phone') }}
              </label>
              <input
                v-model="form.clientPhone"
                type="tel"
                :placeholder="t('sell_page.placeholder_phone')"
                required
                maxlength="10"
                @input="form.clientPhone = form.clientPhone.replace(/\D/g, '').slice(0, 10)"
                @paste.prevent
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
              />
            </div>
            <div class="sm:col-span-2">
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                {{ t('sell_page.label_whatsapp') }}
              </label>
              <input
                v-model="form.clientWhatsapp"
                type="tel"
                :placeholder="t('sell_page.placeholder_whatsapp')"
                maxlength="10"
                @input="form.clientWhatsapp = form.clientWhatsapp.replace(/\D/g, '').slice(0, 10)"
                @paste.prevent
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
              />
            </div>
          </div>
        </div>

        <!-- BLOCK B: Votre véhicule -->
        <div class="bg-brand-gray border border-brand-border rounded-xl p-6 mb-5 ltr:text-left rtl:text-right">
          <div class="flex items-center gap-2 mb-5">
            <div class="w-6 h-6 rounded-full bg-brand-red flex items-center justify-center flex-shrink-0">
              <span class="font-sans text-white text-xs font-bold">2</span>
            </div>
            <p class="font-sans text-brand-gold text-xs uppercase tracking-widest">{{ t('sell_page.step2').toUpperCase() }}</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">{{ t('sell_page.label_make') }}</label>
              <input
                v-model="form.make"
                type="text"
                :placeholder="t('sell_page.placeholder_make')"
                required
                maxlength="10"
                @paste.prevent
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
              />
            </div>
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">{{ t('sell_page.label_model') }}</label>
              <input
                v-model="form.model"
                type="text"
                :placeholder="t('sell_page.placeholder_model')"
                required
                maxlength="10"
                @paste.prevent
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
              />
            </div>
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">{{ t('sell_page.label_year') }}</label>
              <input
                v-model="form.year"
                type="text"
                inputmode="numeric"
                :placeholder="t('sell_page.placeholder_year')"
                required
                maxlength="4"
                @input="form.year = form.year ? String(form.year).replace(/\D/g, '').slice(0, 4) : ''"
                @paste.prevent
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
              />
            </div>
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">{{ t('sell_page.label_mileage') }}</label>
              <input
                v-model="form.mileage"
                type="text"
                inputmode="numeric"
                :placeholder="t('sell_page.placeholder_mileage')"
                maxlength="10"
                @input="form.mileage = form.mileage ? String(form.mileage).replace(/\D/g, '').slice(0, 10) : ''"
                @paste.prevent
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
              />
            </div>
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">{{ t('sell_page.label_fuel') }}</label>
              <select
                v-model="form.fuelType"
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors"
              >
                <option value="">{{ t('sell_page.fuel_choose') }}</option>
                <option :value="t('sell_page.fuel_essence')">{{ t('sell_page.fuel_essence') }}</option>
                <option :value="t('sell_page.fuel_diesel')">{{ t('sell_page.fuel_diesel') }}</option>
                <option :value="t('sell_page.fuel_hybrid')">{{ t('sell_page.fuel_hybrid') }}</option>
                <option :value="t('sell_page.fuel_electric')">{{ t('sell_page.fuel_electric') }}</option>
                <option :value="t('sell_page.fuel_lpg')">{{ t('sell_page.fuel_lpg') }}</option>
              </select>
            </div>
            <div>
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">{{ t('sell_page.label_price') }}</label>
              <input
                v-model="form.askingPrice"
                type="text"
                inputmode="numeric"
                :placeholder="t('sell_page.placeholder_price')"
                maxlength="10"
                @input="form.askingPrice = form.askingPrice ? String(form.askingPrice).replace(/\D/g, '').slice(0, 10) : ''"
                @paste.prevent
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600"
              />
            </div>
            <div class="sm:col-span-2 lg:col-span-3">
              <label class="font-sans text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">
                {{ t('sell_page.label_description') }}
              </label>
              <textarea
                v-model="form.description"
                rows="4"
                maxlength="100"
                @paste.prevent
                :placeholder="t('sell_page.placeholder_description')"
                class="w-full bg-brand-input border border-brand-border text-white font-sans text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-brand-gold transition-colors placeholder-gray-600 resize-none"
              />
            </div>
          </div>
        </div>

        <!-- BLOCK C: Photos -->
        <div class="bg-brand-gray border border-brand-border rounded-xl p-6 mb-8 ltr:text-left rtl:text-right">
          <div class="flex items-center gap-2 mb-5">
            <div class="w-6 h-6 rounded-full bg-brand-red flex items-center justify-center flex-shrink-0">
              <span class="font-sans text-white text-xs font-bold">3</span>
            </div>
            <p class="font-sans text-brand-gold text-xs uppercase tracking-widest">{{ t('sell_page.step3_title') }}</p>
          </div>

          <!-- Upload zone -->
          <div
            class="border-2 border-dashed border-brand-border rounded-xl p-10 text-center hover:border-brand-gold transition-colors cursor-pointer group"
            @click="openWidget"
          >
            <svg class="mx-auto mb-3 text-gray-600 group-hover:text-brand-gold transition-colors"
              xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" stroke-width="1.5"
              stroke-linecap="round" stroke-linejoin="round">
              <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
            <p class="font-sans text-white text-sm mb-1 group-hover:text-brand-gold transition-colors">
              {{ t('sell_page.upload_click') }}
            </p>
            <p class="font-sans text-gray-600 text-xs">
              {{ t('sell_page.upload_hint') }}
            </p>
            <p class="font-sans text-gray-700 text-xs mt-2">Powered by Cloudinary</p>
          </div>

          <!-- Photo tips -->
          <div class="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
            <div v-for="tip in photoTips" :key="tip"
              class="flex items-center gap-1.5 font-sans text-gray-600 text-xs">
              <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24"
                fill="none" stroke="#C9A84C" stroke-width="3"
                stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {{ tip }}
            </div>
          </div>

          <!-- Preview grid -->
          <div v-if="uploadedImages.length > 0"
            class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mt-5">
            <div
              v-for="(img, i) in uploadedImages" :key="i"
              class="relative aspect-square rounded-lg overflow-hidden group/img"
            >
              <img
                :src="thumbUrl(img)"
                class="w-full h-full object-cover"
                alt="photo"
              />
              <!-- First image badge -->
              <div v-if="i === 0"
                class="absolute bottom-0 inset-x-0 bg-brand-gold text-black font-sans text-xs text-center py-0.5">
                {{ t('sell_page.badge_main') }}
              </div>
              <!-- Remove button -->
              <button
                @click="uploadedImages.splice(i, 1)"
                class="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-600 text-white text-xs flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity hover:bg-red-500"
              >
                ×
              </button>
            </div>
            <!-- Add more -->
            <div
              v-if="uploadedImages.length < 10"
              @click="openWidget"
              class="aspect-square rounded-lg border-2 border-dashed border-brand-border flex items-center justify-center cursor-pointer hover:border-brand-gold transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                fill="none" stroke="#444" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5"  y1="12" x2="19" y2="12"/>
              </svg>
            </div>
          </div>
        </div>

        <!-- Error -->
        <div
          v-if="errorMsg"
          class="bg-red-900/30 border border-red-800/60 text-red-300 font-sans text-sm px-4 py-3 rounded-lg mb-5 flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {{ errorMsg }}
        </div>

        <!-- Submit -->
        <button
          @click="submitProposal"
          :disabled="submitting"
          class="w-full bg-brand-red text-white font-sans font-medium text-base py-4 rounded-lg hover:bg-red-800 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <svg
            v-if="submitting"
            class="animate-spin w-5 h-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg>
          {{ submitting ? t('sell_page.submitting') : t('sell_page.submit_btn') }}
        </button>

        <p class="font-sans text-gray-600 text-xs text-center mt-3">
          {{ t('sell_page.security_notice') }}
        </p>

      </div>
    </section>

    <FooterSection />
    <WhatsAppButton />
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import NavBar from '../../components/ui/NavBar.vue'
import FooterSection from '../../components/ui/FooterSection.vue'
import WhatsAppButton from '../../components/ui/WhatsAppButton.vue'
import { supabase } from '../../lib/supabase.js'

const { t } = useI18n()

const CLOUD         = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

const submitted      = ref(false)
const submitting     = ref(false)
const errorMsg       = ref('')
const uploadedImages = ref([])
const currentStep    = ref(0)

const steps = computed(() => [
  t('sell_page.step1'),
  t('sell_page.step2'),
  t('sell_page.step3')
])

const form = reactive({
  clientName:     '',
  clientPhone:    '',
  clientWhatsapp: '',
  make:           '',
  model:          '',
  year:           null,
  mileage:        null,
  fuelType:       '',
  askingPrice:    null,
  description:    '',
})

const guarantees = computed(() => [
  {
    text: t('sell_page.guarantee1'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C0162A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  },
  {
    text: t('sell_page.guarantee2'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C0162A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>`,
  },
  {
    text: t('sell_page.guarantee3'),
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C0162A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  },
])

const photoTips = computed(() => [
  t('sell_page.tip1'), t('sell_page.tip2'), t('sell_page.tip3'),
  t('sell_page.tip4'), t('sell_page.tip5'), t('sell_page.tip6'),
])

function openWidget() {
  if (!window.cloudinary) {
    errorMsg.value = t('sell_page.err_cloudinary')
    return
  }
  window.cloudinary.openUploadWidget(
    {
      cloudName:    CLOUD,
      uploadPreset: UPLOAD_PRESET,
      sources:      ['local', 'camera'],
      multiple:     true,
      maxFiles:     10 - uploadedImages.value.length,
      maxFileSize:  5000000,
      resourceType: 'image',
      folder:       'auto-ouest-plus/proposals',
      cropping:     false,
    },
    (error, result) => {
      if (error) { console.error('Upload error:', error); return }
      if (result.event === 'success') {
        uploadedImages.value.push(result.info.public_id)
      }
    }
  )
}

async function submitProposal() {
  errorMsg.value = ''

  // Basic validation
  if (!form.clientName.trim() || !form.clientPhone.trim()) {
    errorMsg.value = t('sell_page.err_name_phone')
    return
  }
  if (!form.make.trim() || !form.model.trim() || !form.year) {
    errorMsg.value = t('sell_page.err_car_details')
    return
  }

  submitting.value = true

  const { error } = await supabase.from('proposals').insert({
    client_name:     form.clientName,
    client_phone:    form.clientPhone,
    client_whatsapp: form.clientWhatsapp || form.clientPhone,
    make:            form.make,
    model:           form.model,
    year:            form.year ? parseInt(form.year, 10) : null,
    mileage:         form.mileage ? parseInt(form.mileage, 10) : null,
    fuel_type:       form.fuelType,
    asking_price:    form.askingPrice ? parseInt(form.askingPrice, 10) : null,
    description:     form.description,
    images:          uploadedImages.value,
    status:          'pending',
  })

  submitting.value = false

  if (error) {
    errorMsg.value = t('sell_page.err_submit')
    console.error('Supabase insert error:', error)
    return
  }

  submitted.value = true
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function resetForm() {
  Object.assign(form, {
    clientName: '', clientPhone: '', clientWhatsapp: '',
    make: '', model: '', year: null, mileage: null,
    fuelType: '', askingPrice: null, description: '',
  })
  uploadedImages.value = []
  submitted.value = false
  errorMsg.value  = ''
}

function thumbUrl(id) {
  return `https://res.cloudinary.com/${CLOUD}/image/upload/f_auto,q_auto,w_200,h_200,c_fill/${id}`
}
</script>
