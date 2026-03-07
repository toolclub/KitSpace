<template>
  <header class="header">
    <div class="header-brand">
      <span class="header-icon">💬</span>
      <div>
        <h1 class="header-title">{{ t('app.title') }}</h1>
        <p class="header-subtitle">{{ t('app.subtitle') }}</p>
      </div>
    </div>
    <button class="lang-btn" @click="toggleLang">
      <span class="lang-icon">🌐</span>
      {{ t('app.switchLang') }}
    </button>
  </header>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

function toggleLang() {
  locale.value = locale.value === 'zh' ? 'en' : 'zh'
}
</script>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  background: #ffffff;
  border-bottom: 1.5px solid #e2e8f0;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  z-index: 10;
  flex-shrink: 0;
}

.header-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.header-icon {
  font-size: 28px;
}

.header-title {
  font-size: 18px;
  font-weight: 800;
  color: #1a202c;
  letter-spacing: -0.02em;
}

.header-subtitle {
  font-size: 12px;
  color: #718096;
}

.lang-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  background: #f8f9fa;
  border: 1.5px solid #e2e8f0;
  border-radius: 20px;
  font-weight: 600;
  font-size: 13px;
  color: #4a5568;
  transition: all 0.15s ease;
}
.lang-btn:hover {
  background: #e2e8f0;
  border-color: #cbd5e0;
}
.lang-icon {
  font-size: 14px;
}
</style>
