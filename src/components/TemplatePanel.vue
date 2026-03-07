<template>
  <div class="card">
    <div class="section-title">{{ t('template.title') }}</div>
    <div class="template-grid">
      <button
        v-for="th in themes"
        :key="th.value"
        class="tpl-btn"
        @click="loadTemplate(th.value as ChatTheme)"
      >
        <span>{{ th.icon }}</span>
        <span>{{ t(`template.${th.value}`) }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useChatStore } from '../stores/chat'
import { useTemplates } from '../composables/useTemplates'
import type { ChatTheme } from '../types'

const { t, locale } = useI18n()
const chatStore = useChatStore()
const { getTemplatesByLocale } = useTemplates()

const themes = [
  { value: 'funny', icon: '😂' },
  { value: 'office', icon: '💼' },
  { value: 'drama', icon: '🎭' },
]

function loadTemplate(theme: ChatTheme) {
  if (chatStore.messages.length > 0 && !confirm(t('template.replace'))) return
  const tpl = getTemplatesByLocale(locale.value, theme)
  if (tpl) {
    chatStore.loadTemplate(tpl.messages)
    chatStore.theme = theme
  }
}
</script>

<style scoped>
.template-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.tpl-btn {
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
.tpl-btn:hover {
  border-color: #f6ad55;
  background: #fffaf0;
  color: #dd6b20;
}
.tpl-btn span:first-child { font-size: 20px; }
</style>
