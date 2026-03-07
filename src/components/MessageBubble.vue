<template>
  <!-- WhatsApp bubble -->
  <div
    v-if="chatStyle === 'whatsapp'"
    class="wa-message"
    :class="isOwn ? 'wa-sent' : 'wa-received'"
  >
    <div v-if="!isOwn" class="wa-avatar" :style="{ background: character?.avatarColor }">
      {{ character?.name[0]?.toUpperCase() }}
    </div>
    <div class="wa-bubble" :class="isOwn ? 'wa-bubble-sent' : 'wa-bubble-received'">
      <div v-if="!isOwn" class="wa-sender" :style="{ color: character?.avatarColor }">
        {{ character?.name }}
      </div>
      <div class="wa-content">{{ message.content }}</div>
      <div class="wa-time">
        {{ message.time || defaultTime }}
        <span v-if="isOwn" class="wa-ticks">✓✓</span>
      </div>
    </div>
  </div>

  <!-- iMessage bubble -->
  <div
    v-else-if="chatStyle === 'imessage'"
    class="im-message"
    :class="isOwn ? 'im-sent' : 'im-received'"
  >
    <div v-if="!isOwn" class="im-avatar" :style="{ background: character?.avatarColor }">
      {{ character?.name[0]?.toUpperCase() }}
    </div>
    <div class="im-bubble-wrap">
      <div v-if="!isOwn" class="im-sender">{{ character?.name }}</div>
      <div class="im-bubble" :class="isOwn ? 'im-bubble-sent' : 'im-bubble-received'">
        {{ message.content }}
      </div>
      <div class="im-time" :class="isOwn ? 'im-time-right' : 'im-time-left'">
        {{ message.time || defaultTime }}
      </div>
    </div>
  </div>

  <!-- Discord message -->
  <div v-else class="dc-message">
    <div class="dc-avatar" :style="{ background: character?.avatarColor }">
      {{ character?.name[0]?.toUpperCase() }}
    </div>
    <div class="dc-content-wrap">
      <div class="dc-meta">
        <span class="dc-username" :style="{ color: character?.avatarColor }">
          {{ character?.name }}
        </span>
        <span class="dc-time">{{ message.time || defaultTime }}</span>
      </div>
      <div class="dc-content">{{ message.content }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useChatStore } from '../stores/chat'
import type { Message, ChatStyle } from '../types'

const props = defineProps<{
  message: Message
  chatStyle: ChatStyle
}>()

const chatStore = useChatStore()

const character = computed(() => chatStore.getCharacter(props.message.senderId))
const isOwn = computed(() => chatStore.isOwn(props.message.senderId))

const defaultTime = computed(() => {
  const now = new Date()
  return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
})
</script>

<style scoped>
/* ======== WhatsApp ======== */
.wa-message {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  max-width: 80%;
}
.wa-received { align-self: flex-start; }
.wa-sent { align-self: flex-end; flex-direction: row-reverse; }

.wa-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 12px;
  flex-shrink: 0;
}

.wa-bubble {
  padding: 6px 10px 4px;
  border-radius: 8px;
  max-width: 220px;
  position: relative;
}
.wa-bubble-received {
  background: #ffffff;
  border-radius: 0 8px 8px 8px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.12);
}
.wa-bubble-sent {
  background: #dcf8c6;
  border-radius: 8px 0 8px 8px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.12);
}

.wa-sender {
  font-size: 11px;
  font-weight: 700;
  margin-bottom: 2px;
}
.wa-content {
  font-size: 13px;
  color: #303030;
  line-height: 1.4;
  word-break: break-word;
  white-space: pre-wrap;
}
.wa-time {
  font-size: 10px;
  color: #999;
  text-align: right;
  margin-top: 3px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 3px;
}
.wa-ticks { color: #4fc3f7; font-size: 11px; }

/* ======== iMessage ======== */
.im-message {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  max-width: 82%;
}
.im-received { align-self: flex-start; }
.im-sent { align-self: flex-end; flex-direction: row-reverse; }

.im-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 12px;
  flex-shrink: 0;
}

.im-bubble-wrap {
  display: flex;
  flex-direction: column;
  max-width: 220px;
}
.im-sender {
  font-size: 11px;
  color: #999;
  margin-bottom: 2px;
  padding-left: 4px;
}
.im-bubble {
  padding: 9px 14px;
  border-radius: 18px;
  font-size: 14px;
  line-height: 1.4;
  word-break: break-word;
  white-space: pre-wrap;
}
.im-bubble-received {
  background: #e5e5ea;
  color: #1a1a1a;
  border-bottom-left-radius: 4px;
}
.im-bubble-sent {
  background: #007AFF;
  color: white;
  border-bottom-right-radius: 4px;
}
.im-time {
  font-size: 10px;
  color: #999;
  margin-top: 3px;
  padding: 0 4px;
}
.im-time-left { text-align: left; }
.im-time-right { text-align: right; }

/* ======== Discord ======== */
.dc-message {
  display: flex;
  gap: 14px;
  padding: 4px 16px;
  transition: background 0.1s;
}
.dc-message:hover { background: rgba(4,4,5,0.07); }

.dc-avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 15px;
  flex-shrink: 0;
  margin-top: 2px;
}

.dc-content-wrap { flex: 1; }
.dc-meta {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 3px;
}
.dc-username {
  font-size: 14px;
  font-weight: 700;
}
.dc-time {
  font-size: 11px;
  color: #72767d;
}
.dc-content {
  font-size: 14px;
  color: #dcddde;
  line-height: 1.45;
  word-break: break-word;
  white-space: pre-wrap;
}
</style>
