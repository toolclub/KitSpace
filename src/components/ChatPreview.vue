<template>
  <div class="preview-wrapper">
    <div class="preview-label">{{ t('preview.title') }}</div>

    <!-- Phone frame -->
    <div
      class="phone-frame"
      :class="`phone-${chatStore.style}`"
      ref="phoneRef"
    >
      <!-- WhatsApp / iMessage phone style -->
      <template v-if="chatStore.style !== 'discord'">
        <!-- Status bar -->
        <div class="status-bar" :class="`status-${chatStore.style}`">
          <span class="status-time">{{ currentTime }}</span>
          <span class="status-icons">
            <span>●●●</span>
            <span>WiFi</span>
            <span>🔋</span>
          </span>
        </div>

        <!-- Chat header -->
        <div class="chat-header" :class="`header-${chatStore.style}`">
          <div class="header-avatar" :style="{ background: headerAvatarColor }">
            {{ headerAvatarLetter }}
          </div>
          <div class="header-info">
            <div class="header-name">{{ headerName }}</div>
            <div class="header-status">online</div>
          </div>
          <div class="header-icons">
            <span v-if="chatStore.style === 'whatsapp'">📞 📹 ⋮</span>
            <span v-else>📞 FaceTime</span>
          </div>
        </div>

        <!-- Messages -->
        <div class="messages-area" :class="`messages-${chatStore.style}`">
          <div v-if="!chatStore.hasMessages" class="msg-empty">
            {{ t('preview.empty') }}
          </div>
          <MessageBubble
            v-for="msg in chatStore.messages"
            :key="msg.id"
            :message="msg"
            :chat-style="chatStore.style"
          />
        </div>

        <!-- Fake input bar -->
        <div class="input-bar" :class="`inputbar-${chatStore.style}`">
          <span v-if="chatStore.style === 'whatsapp'" class="input-icon">😊</span>
          <div class="input-field">
            <span v-if="chatStore.style === 'imessage'" class="input-apps">App</span>
          </div>
          <span class="input-send">
            <span v-if="chatStore.style === 'whatsapp'">🎤</span>
            <span v-else class="send-btn">▲</span>
          </span>
        </div>
      </template>

      <!-- Discord style (desktop-like) -->
      <template v-else>
        <div class="discord-header">
          <span class="discord-hash">#</span>
          <span class="discord-channel">{{ headerName.toLowerCase().replace(' ', '-') || 'general' }}</span>
        </div>
        <div class="discord-messages">
          <div v-if="!chatStore.hasMessages" class="msg-empty discord-empty">
            {{ t('preview.empty') }}
          </div>
          <MessageBubble
            v-for="msg in chatStore.messages"
            :key="msg.id"
            :message="msg"
            chat-style="discord"
          />
        </div>
        <div class="discord-input">
          <div class="discord-input-box">
            <span class="discord-plus">+</span>
            <span class="discord-placeholder">Message #{{ headerName.toLowerCase().replace(' ', '-') || 'general' }}</span>
            <span class="discord-emoji">😊</span>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useChatStore } from '../stores/chat'
import MessageBubble from './MessageBubble.vue'

const emit = defineEmits<{
  previewReady: [el: HTMLElement]
}>()

const { t } = useI18n()
const chatStore = useChatStore()
const phoneRef = ref<HTMLElement | null>(null)

const currentTime = computed(() => {
  const now = new Date()
  return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
})

const otherCharacter = computed(() => chatStore.characters.find(c => !c.isOwn))

const headerName = computed(() =>
  otherCharacter.value?.name ?? chatStore.characters[0]?.name ?? 'Chat'
)
const headerAvatarColor = computed(() =>
  otherCharacter.value?.avatarColor ?? '#718096'
)
const headerAvatarLetter = computed(() =>
  headerName.value[0]?.toUpperCase() ?? '?'
)

onMounted(() => {
  if (phoneRef.value) emit('previewReady', phoneRef.value)
})
</script>

<style scoped>
.preview-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  height: 100%;
  justify-content: center;
}

.preview-label {
  font-size: 12px;
  font-weight: 700;
  color: #718096;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

/* ========== PHONE FRAME ========== */
.phone-frame {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 25px 60px rgba(0,0,0,0.3), 0 0 0 2px rgba(0,0,0,0.1);
}

/* WhatsApp */
.phone-whatsapp {
  width: 320px;
  height: 600px;
  border-radius: 36px;
  border: 8px solid #1a1a1a;
  background: #e5ddd5;
}

/* iMessage */
.phone-imessage {
  width: 320px;
  height: 600px;
  border-radius: 36px;
  border: 8px solid #d4d4d4;
  background: #ffffff;
}

/* Discord */
.phone-discord {
  width: 460px;
  height: 560px;
  border-radius: 12px;
  border: none;
  background: #36393f;
}

/* ========== STATUS BAR ========== */
.status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 16px 4px;
  font-size: 11px;
  font-weight: 700;
  flex-shrink: 0;
}
.status-whatsapp {
  background: #075e54;
  color: white;
}
.status-imessage {
  background: #f5f5f5;
  color: #1a1a1a;
}
.status-time { font-weight: 800; }
.status-icons { display: flex; gap: 6px; font-size: 10px; }

/* ========== CHAT HEADER ========== */
.chat-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  flex-shrink: 0;
}
.header-whatsapp {
  background: #075e54;
  color: white;
}
.header-imessage {
  background: #f5f5f5;
  color: #1a1a1a;
  border-bottom: 1px solid #ddd;
}

.header-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 15px;
  flex-shrink: 0;
}
.header-info { flex: 1; }
.header-name { font-size: 14px; font-weight: 700; line-height: 1.2; }
.header-status { font-size: 11px; opacity: 0.75; }
.header-icons { font-size: 12px; opacity: 0.8; }

/* ========== MESSAGES AREA ========== */
.messages-area {
  flex: 1;
  overflow-y: auto;
  padding: 12px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.messages-whatsapp { background: #e5ddd5; }
.messages-imessage { background: #ffffff; }

.msg-empty {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: 13px;
  color: #a0aec0;
  padding: 20px;
}

/* ========== INPUT BAR ========== */
.input-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  flex-shrink: 0;
}
.inputbar-whatsapp {
  background: #f0f0f0;
}
.inputbar-imessage {
  background: #f5f5f5;
  border-top: 1px solid #e0e0e0;
}
.input-icon { font-size: 20px; }
.input-field {
  flex: 1;
  background: white;
  border-radius: 20px;
  height: 32px;
  display: flex;
  align-items: center;
  padding: 0 12px;
  border: 1px solid #ddd;
}
.input-apps { font-size: 11px; color: #999; }
.input-send { font-size: 20px; cursor: pointer; }
.send-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: #007AFF;
  color: white;
  border-radius: 50%;
  font-size: 12px;
}

/* ========== DISCORD ========== */
.discord-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: #2f3136;
  border-bottom: 1px solid #202225;
  color: white;
  font-weight: 700;
  flex-shrink: 0;
}
.discord-hash {
  color: #72767d;
  font-size: 18px;
  font-weight: 900;
}
.discord-channel { font-size: 14px; }

.discord-messages {
  flex: 1;
  overflow-y: auto;
  padding: 12px 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.discord-empty {
  color: #72767d;
}

.discord-input {
  padding: 0 16px 16px;
  flex-shrink: 0;
  background: #36393f;
}
.discord-input-box {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #40444b;
  border-radius: 8px;
  padding: 10px 14px;
}
.discord-plus {
  color: #72767d;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
}
.discord-placeholder {
  flex: 1;
  color: #72767d;
  font-size: 13px;
}
.discord-emoji { font-size: 18px; cursor: pointer; }
</style>
