<template>
  <div class="card">
    <div class="section-title">{{ t('characters.title') }}</div>

    <!-- Add character form -->
    <div class="add-form">
      <div class="form-row">
        <input
          v-model="newName"
          :placeholder="t('characters.namePlaceholder')"
          maxlength="20"
          @keydown.enter="addChar"
        />
        <label class="own-label">
          <input type="checkbox" v-model="newIsOwn" />
          {{ t('characters.isOwn') }}
        </label>
      </div>
      <button
        class="btn btn-primary"
        :disabled="!newName.trim() || chatStore.characters.length >= 5"
        @click="addChar"
      >
        + {{ t('characters.add') }}
      </button>
    </div>

    <p v-if="chatStore.characters.length >= 5" class="warn-text">
      {{ t('characters.maxReached') }}
    </p>

    <!-- Character list -->
    <div v-if="chatStore.characters.length === 0" class="empty-text">
      {{ t('characters.noChars') }}
    </div>
    <div v-else class="char-list">
      <div v-for="char in chatStore.characters" :key="char.id" class="char-item">
        <div class="avatar" :style="{ background: char.avatarColor }">
          {{ char.name[0]?.toUpperCase() }}
        </div>
        <div class="char-info">
          <span class="char-name">{{ char.name }}</span>
          <span v-if="char.isOwn" class="badge-own">Me</span>
        </div>
        <button class="btn btn-danger btn-sm" @click="chatStore.removeCharacter(char.id)">
          ✕
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useChatStore } from '../stores/chat'

const { t } = useI18n()
const chatStore = useChatStore()

const newName = ref('')
const newIsOwn = ref(false)

function addChar() {
  if (!newName.value.trim()) return
  chatStore.addCharacter(newName.value, newIsOwn.value)
  newName.value = ''
  newIsOwn.value = false
}
</script>

<style scoped>
.add-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
}

.form-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.own-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #718096;
  font-weight: 500;
  text-transform: none;
  letter-spacing: 0;
  cursor: pointer;
}
.own-label input[type="checkbox"] {
  width: auto;
  margin: 0;
  padding: 0;
  border: none;
  cursor: pointer;
}

.warn-text {
  font-size: 12px;
  color: #e53e3e;
  margin-bottom: 8px;
}

.empty-text {
  font-size: 13px;
  color: #a0aec0;
  text-align: center;
  padding: 16px 0;
}

.char-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.char-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1.5px solid #e2e8f0;
}

.avatar {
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

.char-info {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
}

.char-name {
  font-weight: 600;
  font-size: 14px;
}

.badge-own {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 7px;
  background: #c6f6d5;
  color: #276749;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
</style>
