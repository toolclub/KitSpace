<template>
  <div class="app-layout">
    <HeaderBar />
    <main class="app-main">
      <div class="panel left-panel">
        <StyleThemeSelector />
        <CharacterManager />
        <MessageEditor />
        <TemplatePanel />
        <ExportPanel :preview-ref="previewRef" />
      </div>
      <div class="panel right-panel">
        <ChatPreview @preview-ready="setPreviewRef" />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import HeaderBar from './components/HeaderBar.vue'
import StyleThemeSelector from './components/StyleThemeSelector.vue'
import CharacterManager from './components/CharacterManager.vue'
import MessageEditor from './components/MessageEditor.vue'
import TemplatePanel from './components/TemplatePanel.vue'
import ExportPanel from './components/ExportPanel.vue'
import ChatPreview from './components/ChatPreview.vue'

const previewRef = ref<HTMLElement | null>(null)

function setPreviewRef(el: HTMLElement) {
  previewRef.value = el
}
</script>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.app-main {
  flex: 1;
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 0;
  overflow: hidden;
}

.left-panel {
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #f8fafc;
  border-right: 1.5px solid #e2e8f0;
}

.right-panel {
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #edf2f7;
  padding: 24px;
}

@media (max-width: 768px) {
  .app-main {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr;
    overflow-y: auto;
  }
  .left-panel {
    overflow-y: visible;
    border-right: none;
    border-bottom: 1.5px solid #e2e8f0;
  }
  .right-panel {
    min-height: 600px;
    padding: 16px;
  }
}
</style>
