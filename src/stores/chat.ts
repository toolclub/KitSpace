import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Character, Message, ChatStyle, ChatTheme, TemplateMessage } from '../types'

function generateColor(name: string): string {
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57',
    '#FF9FF3', '#54A0FF', '#5F27CD', '#00D2D3', '#FF9F43',
    '#2ECC71', '#E74C3C', '#3498DB', '#9B59B6', '#F39C12',
  ]
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}

export const useChatStore = defineStore('chat', () => {
  const style = ref<ChatStyle>('whatsapp')
  const theme = ref<ChatTheme>('funny')
  const characters = ref<Character[]>([])
  const messages = ref<Message[]>([])

  const selfCharacter = computed(() => characters.value.find(c => c.isOwn))
  const hasMessages = computed(() => messages.value.length > 0)

  function addCharacter(name: string, isOwn: boolean = false) {
    if (characters.value.length >= 5) return false
    if (isOwn) {
      characters.value.forEach(c => (c.isOwn = false))
    }
    characters.value.push({
      id: crypto.randomUUID(),
      name: name.trim(),
      avatarColor: generateColor(name),
      isOwn,
    })
    return true
  }

  function removeCharacter(id: string) {
    characters.value = characters.value.filter(c => c.id !== id)
    messages.value = messages.value.filter(m => m.senderId !== id)
  }

  function addMessage(senderId: string, content: string, time?: string) {
    messages.value.push({
      id: crypto.randomUUID(),
      senderId,
      content: content.trim(),
      time: time?.trim() || undefined,
    })
  }

  function removeMessage(id: string) {
    messages.value = messages.value.filter(m => m.id !== id)
  }

  function clearMessages() {
    messages.value = []
  }

  function loadTemplate(templateMessages: TemplateMessage[]) {
    characters.value = []
    messages.value = []

    // Collect unique senders
    const senderMap = new Map<string, string>()
    const ownSender = templateMessages.find(m => m.isOwn)?.sender

    templateMessages.forEach(m => {
      if (!senderMap.has(m.sender)) {
        const id = crypto.randomUUID()
        senderMap.set(m.sender, id)
        characters.value.push({
          id,
          name: m.sender,
          avatarColor: generateColor(m.sender),
          isOwn: m.sender === ownSender && m.isOwn,
        })
      }
    })

    templateMessages.forEach(m => {
      const senderId = senderMap.get(m.sender)!
      messages.value.push({
        id: crypto.randomUUID(),
        senderId,
        content: m.content,
        time: m.time,
      })
    })
  }

  function getCharacter(id: string): Character | undefined {
    return characters.value.find(c => c.id === id)
  }

  function isOwn(senderId: string): boolean {
    return characters.value.find(c => c.id === senderId)?.isOwn ?? false
  }

  return {
    style, theme, characters, messages,
    selfCharacter, hasMessages,
    addCharacter, removeCharacter,
    addMessage, removeMessage, clearMessages,
    loadTemplate, getCharacter, isOwn,
  }
})
