export type ChatStyle = 'whatsapp' | 'discord' | 'imessage'
export type ChatTheme = 'funny' | 'office' | 'drama'

export interface Character {
  id: string
  name: string
  avatarColor: string
  isOwn: boolean
}

export interface Message {
  id: string
  senderId: string
  content: string
  time?: string
}

export interface TemplateMessage {
  sender: string
  isOwn: boolean
  content: string
  time?: string
}

export interface Template {
  id: string
  theme: ChatTheme
  messages: TemplateMessage[]
}
