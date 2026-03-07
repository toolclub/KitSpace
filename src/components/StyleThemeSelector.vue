<template>
  <div class="card">
    <div class="section-title">{{ t('style.title') }}</div>
    <div class="style-grid">
      <button
        v-for="s in styles"
        :key="s.value"
        class="style-btn"
        :class="{ active: chatStore.style === s.value }"
        @click="chatStore.style = s.value"
      >
        <span class="style-icon">{{ s.icon }}</span>
        <span>{{ t(`style.${s.value}`) }}</span>
      </button>
    </div>

    <div class="section-title" style="margin-top: 14px;">{{ t('theme.title') }}</div>
    <div class="theme-grid">
      <button
        v-for="th in themes"
        :key="th.value"
        class="theme-btn"
        :class="{ active: chatStore.theme === th.value }"
        @click="chatStore.theme = th.value"
      >
        {{ th.icon }} {{ t(`theme.${th.value}`) }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useChatStore } from '../stores/chat'
import type { ChatStyle, ChatTheme } from '../types'

const { t } = useI18n()
const chatStore = useChatStore()

const styles: { value: ChatStyle; icon: string }[] = [
  { value: 'whatsapp', icon: '📱' },
  { value: 'discord', icon: '🎮' },
  { value: 'imessage', icon: '🍎' },
]

const themes: { value: ChatTheme; icon: string }[] = [
  { value: 'funny', icon: '😂' },
  { value: 'office', icon: '💼' },
  { value: 'drama', icon: '🎭' },
]
</script>

<style scoped>
.style-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.style-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 6px;
  background: #f8fafc;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 600;
  color: #718096;
  transition: all 0.15s;
}
.style-btn:hover { border-color: #25D366; color: #25D366; }
.style-btn.active {
  border-color: #25D366;
  background: #f0fdf4;
  color: #16a34a;
}
.style-icon { font-size: 20px; }

.theme-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.theme-btn {
  padding: 8px 6px;
  background: #f8fafc;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 600;
  color: #718096;
  transition: all 0.15s;
}
.theme-btn:hover { border-color: #667eea; color: #667eea; }
.theme-btn.active {
  border-color: #667eea;
  background: #ebf4ff;
  color: #5a67d8;
}
</style>
