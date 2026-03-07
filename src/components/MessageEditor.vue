<template>
  <div class="card">
    <div class="section-title">{{ t('messages.title') }}</div>

    <!-- Add message form -->
    <div v-if="chatStore.characters.length > 0" class="add-form">
      <div class="field">
        <label>{{ t('messages.sender') }}</label>
        <select v-model="selectedSenderId">
          <option v-for="char in chatStore.characters" :key="char.id" :value="char.id">
            {{ char.name }}{{ char.isOwn ? ' (Me)' : '' }}
          </option>
        </select>
      </div>

      <div class="field">
        <label>{{ t('messages.content') }}</label>
        <textarea
          v-model="msgContent"
          :placeholder="t('messages.contentPlaceholder')"
          rows="2"
          maxlength="500"
          @keydown.ctrl.enter="addMsg"
        />
      </div>

      <div class="field">
        <label>{{ t('messages.time') }}</label>
        <input
          v-model="msgTime"
          :placeholder="t('messages.timePlaceholder')"
          maxlength="20"
        />
      </div>

      <div class="form-actions">
        <button
          class="btn btn-primary"
          :disabled="!msgContent.trim()"
          @click="addMsg"
        >
          + {{ t('messages.add') }}
        </button>
        <button
          v-if="chatStore.messages.length > 0"
          class="btn btn-danger btn-sm"
          @click="chatStore.clearMessages()"
        >
          {{ t('messages.clear') }}
        </button>
      </div>
    </div>

    <div v-else class="empty-text">
      {{ t('messages.noCharacters') }}
    </div>

    <!-- Message list -->
    <div v-if="chatStore.messages.length > 0" class="msg-list">
      <div
        v-for="msg in chatStore.messages"
        :key="msg.id"
        class="msg-item"
        :class="{ 'msg-own': chatStore.isOwn(msg.senderId) }"
      >
        <div class="msg-meta">
          <span class="msg-sender" :style="{ color: chatStore.getCharacter(msg.senderId)?.avatarColor }">
            {{ chatStore.getCharacter(msg.senderId)?.name }}
          </span>
          <span v-if="msg.time" class="msg-time">{{ msg.time }}</span>
        </div>
        <div class="msg-content">{{ msg.content }}</div>
        <button class="btn-remove" @click="chatStore.removeMessage(msg.id)">✕</button>
      </div>
    </div>
    <div v-else-if="chatStore.characters.length > 0" class="empty-text">
      {{ t('messages.empty') }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useChatStore } from '../stores/chat'

const { t } = useI18n()
const chatStore = useChatStore()

const selectedSenderId = ref('')
const msgContent = ref('')
const msgTime = ref('')

// Auto-select first character when characters change
watch(
  () => chatStore.characters,
  (chars) => {
    if (chars.length > 0 && !selectedSenderId.value) {
      selectedSenderId.value = chars[0].id
    }
    if (!chars.find(c => c.id === selectedSenderId.value)) {
      selectedSenderId.value = chars[0]?.id ?? ''
    }
  },
  { immediate: true, deep: true }
)

function addMsg() {
  if (!msgContent.value.trim() || !selectedSenderId.value) return
  chatStore.addMessage(selectedSenderId.value, msgContent.value, msgTime.value || undefined)
  msgContent.value = ''
}
</script>

<style scoped>
.add-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 14px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

textarea {
  resize: none;
  font-family: inherit;
}

.form-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.empty-text {
  font-size: 13px;
  color: #a0aec0;
  text-align: center;
  padding: 12px 0;
}

.msg-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 240px;
  overflow-y: auto;
}

.msg-item {
  position: relative;
  padding: 8px 32px 8px 10px;
  background: #f8fafc;
  border: 1.5px solid #e2e8f0;
  border-radius: 8px;
  border-left: 3px solid #a0aec0;
}

.msg-item.msg-own {
  border-left-color: #25D366;
}

.msg-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 3px;
}

.msg-sender {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.msg-time {
  font-size: 11px;
  color: #a0aec0;
}

.msg-content {
  font-size: 13px;
  color: #4a5568;
  line-height: 1.4;
  white-space: pre-wrap;
  word-break: break-word;
}

.btn-remove {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 20px;
  height: 20px;
  background: none;
  border: none;
  color: #a0aec0;
  font-size: 11px;
  cursor: pointer;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}
.btn-remove:hover { background: #fed7d7; color: #e53e3e; }
</style>
