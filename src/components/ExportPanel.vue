<template>
  <div class="card">
    <div class="section-title">{{ t('export.title') }}</div>
    <div class="export-btns">
      <button
        class="btn btn-export png"
        :disabled="isExporting || !props.previewRef"
        @click="doExport('png')"
      >
        <span>🖼️</span>
        {{ isExporting ? t('export.downloading') : t('export.png') }}
      </button>
      <button
        class="btn btn-export jpeg"
        :disabled="isExporting || !props.previewRef"
        @click="doExport('jpeg')"
      >
        <span>📷</span>
        {{ isExporting ? t('export.downloading') : t('export.jpeg') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useExport } from '../composables/useExport'

const { t } = useI18n()
const { isExporting, exportImage } = useExport()

const props = defineProps<{
  previewRef: HTMLElement | null
}>()

async function doExport(format: 'png' | 'jpeg') {
  if (!props.previewRef) return
  await exportImage(props.previewRef, format)
}
</script>

<style scoped>
.export-btns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.btn-export {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 12px;
  font-weight: 700;
  font-size: 13px;
  border-radius: 10px;
  transition: all 0.15s;
}

.btn-export.png {
  background: linear-gradient(135deg, #25D366, #128C7E);
  color: white;
}
.btn-export.png:hover:not(:disabled) {
  background: linear-gradient(135deg, #1db954, #0a7a6e);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
}

.btn-export.jpeg {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}
.btn-export.jpeg:hover:not(:disabled) {
  background: linear-gradient(135deg, #5a67d8, #6b3fa0);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-export:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}
</style>
