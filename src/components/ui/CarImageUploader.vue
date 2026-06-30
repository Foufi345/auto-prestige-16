<template>
  <div class="car-uploader">

    <!-- Hidden native file input -->
    <input
      ref="fileInputRef"
      type="file"
      accept="image/jpeg,image/png,image/webp"
      multiple
      class="hidden"
      @change="onFilesSelected"
    />

    <!-- Drop zone (hidden once photos are added) -->
    <div
      v-if="files.length === 0"
      class="drop-zone"
      :class="{ 'drop-zone--active': isDragging }"
      @click="openFilePicker"
      @dragover.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @drop.prevent="onDrop"
    >
      <!-- Camera icon -->
      <div class="drop-zone__icon">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
          <circle cx="12" cy="13" r="4"/>
        </svg>
      </div>

      <p class="drop-zone__title">
        {{ isDragging ? 'Déposez vos photos ici' : 'Cliquer pour ajouter vos photos' }}
      </p>
      <p class="drop-zone__sub">
        JPEG · PNG · WEBP &nbsp;·&nbsp; Max {{ maxFiles }} photos &nbsp;·&nbsp; 10MB par photo
      </p>
      <p class="drop-zone__drag-hint" v-if="!isDragging">
        ou glisser-déposer directement ici
      </p>
    </div>

    <!-- Photo grid (shown once at least 1 file is added) -->
    <div v-else>

      <!-- Tips row above grid -->
      <div class="tips-row">
        <span
          v-for="tip in photoTips"
          :key="tip"
          class="tip-item"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24"
            fill="none" stroke="#C9A84C" stroke-width="3"
            stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          {{ tip }}
        </span>
      </div>

      <!-- Grid -->
      <div class="photo-grid">

        <!-- Each file tile -->
        <div
          v-for="(file, index) in files"
          :key="file.id"
          class="photo-tile"
        >
          <!-- Preview image (blurred while uploading) -->
          <img
            v-if="file.preview"
            :src="file.preview"
            :alt="'Photo ' + (index + 1)"
            class="photo-tile__img"
            :class="{ 'photo-tile__img--uploading': file.status === 'uploading' }"
          />

          <!-- Placeholder while no preview yet -->
          <div v-else class="photo-tile__placeholder">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
              fill="none" stroke="#444" stroke-width="1.5"
              stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
          </div>

          <!-- Uploading overlay: progress bar -->
          <div v-if="file.status === 'uploading'" class="photo-tile__overlay">
            <div class="progress-track">
              <div
                class="progress-fill"
                :style="{ width: file.progress + '%' }"
              />
            </div>
            <p class="progress-label">{{ file.progress }}%</p>
          </div>

          <!-- Error overlay -->
          <div v-else-if="file.status === 'error'" class="photo-tile__error-overlay">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
              fill="none" stroke="#EF4444" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="15" y1="9" x2="9" y2="15"/>
              <line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
            <p class="error-label">Erreur</p>
            <button class="retry-btn" @click.stop="retryUpload(file)">Réessayer</button>
          </div>

          <!-- Success state decorations -->
          <template v-else-if="file.status === 'done'">
            <!-- "Principale" badge on first -->
            <div v-if="index === 0" class="badge-main">Principale</div>

            <!-- Hover actions: move left / remove / move right -->
            <div class="photo-tile__actions">
              <button
                v-if="index > 0"
                class="action-btn action-btn--move"
                @click.stop="moveFile(index, index - 1)"
                title="Déplacer à gauche"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" stroke-width="2.5"
                  stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="15 18 9 12 15 6"/>
                </svg>
              </button>

              <button
                class="action-btn action-btn--remove"
                @click.stop="removeFile(index)"
                title="Supprimer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" stroke-width="2.5"
                  stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>

              <button
                v-if="index < files.length - 1"
                class="action-btn action-btn--move"
                @click.stop="moveFile(index, index + 1)"
                title="Déplacer à droite"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" stroke-width="2.5"
                  stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </button>
            </div>
          </template>
        </div>

        <!-- "Add more" tile -->
        <div
          v-if="files.length < maxFiles"
          class="photo-tile photo-tile--add"
          @click="openFilePicker"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
            fill="none" stroke="#444" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          <span class="add-label">Ajouter</span>
        </div>
      </div>

      <!-- Footer row: count + clear all -->
      <div class="grid-footer">
        <span class="count-label">
          {{ doneCount }} / {{ maxFiles }} photo(s)
          <span v-if="uploadingCount > 0" class="uploading-label">
            — {{ uploadingCount }} en cours...
          </span>
        </span>
        <button
          v-if="files.length > 0"
          class="clear-btn"
          @click="clearAll"
        >
          Tout effacer
        </button>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

// ─── Props & emits ──────────────────────────────────────────────────────────
const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [],
  },
  maxFiles: {
    type: Number,
    default: 10,
  },
})
const emit = defineEmits(['update:modelValue'])

// ─── Cloudinary config ──────────────────────────────────────────────────────
const CLOUD_NAME    = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
const UPLOAD_URL    = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`
const FOLDER        = 'auto-ouest-plus'

// ─── State ──────────────────────────────────────────────────────────────────
const fileInputRef = ref(null)
const isDragging   = ref(false)

// Each file object:
// { id, file, preview, status: 'uploading'|'done'|'error', progress, publicId }
const files = ref([])

let idCounter = 0
const nextId = () => ++idCounter

// ─── Computed ────────────────────────────────────────────────────────────────
const doneCount      = computed(() => files.value.filter(f => f.status === 'done').length)
const uploadingCount = computed(() => files.value.filter(f => f.status === 'uploading').length)

// ─── Sync publicIds back to parent via v-model ────────────────────────────
watch(files, () => {
  const publicIds = files.value
    .filter(f => f.status === 'done' && f.publicId)
    .map(f => f.publicId)
  emit('update:modelValue', publicIds)
}, { deep: true })

// ─── Load existing images from parent (Edit mode) ───────────────────────────
watch(() => props.modelValue, (newVal) => {
  if (files.value.length === 0 && newVal && newVal.length > 0) {
    files.value = newVal.map(publicId => ({
      id: nextId(),
      file: null,
      preview: `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto,w_200,h_200,c_fill/${publicId}`,
      status: 'done',
      progress: 100,
      publicId: publicId
    }))
  }
}, { immediate: true, deep: true })

// ─── Photo tips list ─────────────────────────────────────────────────────────
const photoTips = [
  'Face avant', 'Face arrière', 'Profil gauche',
  'Profil droit', 'Intérieur', 'Compteur km',
]

// ─── Open native file picker ─────────────────────────────────────────────────
function openFilePicker() {
  fileInputRef.value?.click()
}

// ─── Handle files from input or drop ─────────────────────────────────────────
function onFilesSelected(e) {
  handleNewFiles(Array.from(e.target.files || []))
  // Reset input so same file can be re-selected if needed
  e.target.value = ''
}

function onDrop(e) {
  isDragging.value = false
  const dropped = Array.from(e.dataTransfer?.files || [])
  handleNewFiles(dropped)
}

function handleNewFiles(newFiles) {
  const remaining = props.maxFiles - files.value.length
  const toProcess = newFiles
    .filter(f => f.type.startsWith('image/'))
    .slice(0, remaining)

  for (const file of toProcess) {
    const id      = nextId()
    const preview = URL.createObjectURL(file)
    const entry   = { id, file, preview, status: 'uploading', progress: 0, publicId: null }
    files.value.push(entry)
    uploadFile(entry)
  }
}

// ─── Upload a single file to Cloudinary ──────────────────────────────────────
// To switch provider: only change this function.
// The UI (previews, progress bars, grid) stays identical.
function uploadFile(entry) {
  const formData = new FormData()
  formData.append('file',           entry.file)
  formData.append('upload_preset',  UPLOAD_PRESET)
  formData.append('folder',         FOLDER)

  const xhr = new XMLHttpRequest()

  xhr.upload.onprogress = (event) => {
    if (event.lengthComputable) {
      const idx = files.value.findIndex(f => f.id === entry.id)
      if (idx !== -1) {
        files.value[idx].progress = Math.round((event.loaded / event.total) * 100)
      }
    }
  }

  xhr.onload = () => {
    const idx = files.value.findIndex(f => f.id === entry.id)
    if (idx === -1) return
    if (xhr.status >= 200 && xhr.status < 300) {
      const data = JSON.parse(xhr.responseText)
      files.value[idx].status   = 'done'
      files.value[idx].progress = 100
      files.value[idx].publicId = data.public_id
    } else {
      files.value[idx].status = 'error'
    }
  }

  xhr.onerror = () => {
    const idx = files.value.findIndex(f => f.id === entry.id)
    if (idx !== -1) files.value[idx].status = 'error'
  }

  xhr.open('POST', UPLOAD_URL)
  xhr.send(formData)
}

// ─── Retry a failed upload ────────────────────────────────────────────────────
function retryUpload(file) {
  const idx = files.value.findIndex(f => f.id === file.id)
  if (idx === -1) return
  files.value[idx].status   = 'uploading'
  files.value[idx].progress = 0
  files.value[idx].publicId = null
  uploadFile(files.value[idx])
}

// ─── Remove a file ────────────────────────────────────────────────────────────
function removeFile(index) {
  const file = files.value[index]
  if (file?.preview) URL.revokeObjectURL(file.preview)
  files.value.splice(index, 1)
}

// ─── Move file left or right (reorder) ───────────────────────────────────────
function moveFile(from, to) {
  const arr  = [...files.value]
  const item = arr.splice(from, 1)[0]
  arr.splice(to, 0, item)
  files.value = arr
}

// ─── Clear all ────────────────────────────────────────────────────────────────
function clearAll() {
  files.value.forEach(f => { if (f.preview) URL.revokeObjectURL(f.preview) })
  files.value = []
}
</script>

<style scoped>
/* ── Uploader wrapper ──────────────────────────────────────────────── */
.car-uploader {
  width: 100%;
}

/* ── Drop zone ─────────────────────────────────────────────────────── */
.drop-zone {
  border: 2px dashed #2A2A2A;
  border-radius: 12px;
  background: #111111;
  padding: 48px 24px;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.25s ease, background 0.25s ease;
}
.drop-zone:hover,
.drop-zone--active {
  border-color: #C9A84C;
  border-style: solid;
  background: #161200;
}

.drop-zone__icon {
  color: #555;
  margin-bottom: 14px;
  transition: color 0.2s ease;
}
.drop-zone:hover .drop-zone__icon,
.drop-zone--active .drop-zone__icon {
  color: #C9A84C;
}

.drop-zone__title {
  font-family: 'Inter', sans-serif;
  font-size: 15px;
  font-weight: 500;
  color: #FFFFFF;
  margin-bottom: 6px;
  transition: color 0.2s ease;
}
.drop-zone:hover .drop-zone__title,
.drop-zone--active .drop-zone__title {
  color: #C9A84C;
}

.drop-zone__sub {
  font-family: 'Inter', sans-serif;
  font-size: 12px;
  color: #555;
  margin-bottom: 6px;
  letter-spacing: 0.03em;
}

.drop-zone__drag-hint {
  font-family: 'Inter', sans-serif;
  font-size: 11px;
  color: #3A3A3A;
  margin-top: 4px;
}

/* ── Photo tips row ────────────────────────────────────────────────── */
.tips-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin-bottom: 14px;
}
.tip-item {
  font-family: 'Inter', sans-serif;
  font-size: 11px;
  color: #666;
  display: flex;
  align-items: center;
  gap: 5px;
}

/* ── Photo grid ────────────────────────────────────────────────────── */
.photo-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

@media (min-width: 480px) {
  .photo-grid { grid-template-columns: repeat(4, 1fr); }
}
@media (min-width: 768px) {
  .photo-grid { grid-template-columns: repeat(5, 1fr); }
}

/* ── Photo tile ────────────────────────────────────────────────────── */
.photo-tile {
  position: relative;
  aspect-ratio: 1;
  border-radius: 8px;
  overflow: hidden;
  background: #111;
  border: 1px solid #2A2A2A;
  cursor: default;
}

.photo-tile__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: filter 0.3s ease;
}
.photo-tile__img--uploading {
  filter: blur(3px) brightness(0.6);
}

.photo-tile__placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #111;
}

/* ── Upload progress overlay ───────────────────────────────────────── */
.photo-tile__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.45);
  gap: 6px;
}
.progress-track {
  width: 70%;
  height: 3px;
  background: #2A2A2A;
  border-radius: 3px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: #C9A84C;
  border-radius: 3px;
  transition: width 0.2s ease;
}
.progress-label {
  font-family: 'Inter', sans-serif;
  font-size: 10px;
  color: #C9A84C;
  font-weight: 600;
}

/* ── Error overlay ─────────────────────────────────────────────────── */
.photo-tile__error-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(192, 22, 42, 0.55);
  gap: 3px;
}
.error-label {
  font-family: 'Inter', sans-serif;
  font-size: 10px;
  color: #fca5a5;
}
.retry-btn {
  font-family: 'Inter', sans-serif;
  font-size: 9px;
  background: #C0162A;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 2px 7px;
  cursor: pointer;
  margin-top: 2px;
}
.retry-btn:hover { background: #a0111f; }

/* ── "Principale" badge ────────────────────────────────────────────── */
.badge-main {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: #C9A84C;
  color: #000;
  font-family: 'Inter', sans-serif;
  font-size: 9px;
  font-weight: 700;
  text-align: center;
  padding: 2px 0;
  letter-spacing: 0.04em;
}

/* ── Hover action buttons ──────────────────────────────────────────── */
.photo-tile__actions {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: rgba(0, 0, 0, 0.55);
  opacity: 0;
  transition: opacity 0.2s ease;
}
.photo-tile:hover .photo-tile__actions {
  opacity: 1;
}

.action-btn {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s ease;
  color: white;
}
.action-btn--move   { background: rgba(255, 255, 255, 0.18); }
.action-btn--move:hover { background: rgba(201, 168, 76, 0.7); }
.action-btn--remove { background: rgba(192, 22, 42, 0.75); }
.action-btn--remove:hover { background: rgba(192, 22, 42, 1); }

/* ── "Add more" tile ───────────────────────────────────────────────── */
.photo-tile--add {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  background: #111;
  border: 2px dashed #2A2A2A;
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease;
}
.photo-tile--add:hover {
  border-color: #C9A84C;
  background: #141000;
}
.add-label {
  font-family: 'Inter', sans-serif;
  font-size: 10px;
  color: #444;
}
.photo-tile--add:hover .add-label {
  color: #C9A84C;
}

/* ── Grid footer ────────────────────────────────────────────────────── */
.grid-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
}
.count-label {
  font-family: 'Inter', sans-serif;
  font-size: 11px;
  color: #555;
}
.uploading-label {
  color: #C9A84C;
}
.clear-btn {
  font-family: 'Inter', sans-serif;
  font-size: 11px;
  color: #C0162A;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
}
.clear-btn:hover { color: #ef4444; }

/* ── Utility ────────────────────────────────────────────────────────── */
.hidden {
  display: none !important;
}
</style>
