import type { Template } from '../types'

export function useTemplates() {
  const templates: Record<string, Template[]> = {
    zh: [
      {
        id: 'zh-funny',
        theme: 'funny',
        messages: [
          { sender: '小李', isOwn: false, content: '老板说今天要加班到十点', time: '18:00' },
          { sender: '我', isOwn: true, content: '好的我知道了', time: '18:01' },
          { sender: '小李', isOwn: false, content: '你不生气吗', time: '18:01' },
          { sender: '我', isOwn: true, content: '生气有什么用，又不能改变现实', time: '18:02' },
          { sender: '小李', isOwn: false, content: '说得对，好好干，以后就是你的老板', time: '18:03' },
          { sender: '我', isOwn: true, content: '那我就能让别人加班了', time: '18:03' },
          { sender: '小李', isOwn: false, content: '哈哈哈哈哈哈哈', time: '18:04' },
        ],
      },
      {
        id: 'zh-office',
        theme: 'office',
        messages: [
          { sender: '张总', isOwn: false, content: '小王，下午的PPT准备好了吗', time: '13:00' },
          { sender: '我', isOwn: true, content: '还差最后几页，下午两点前肯定搞定', time: '13:02' },
          { sender: '张总', isOwn: false, content: '会议改到一点半了', time: '13:05' },
          { sender: '我', isOwn: true, content: '...好的，我马上', time: '13:05' },
          { sender: '张总', isOwn: false, content: '辛苦了', time: '13:06' },
          { sender: '我', isOwn: true, content: '没事，应该的', time: '13:06' },
          { sender: '我', isOwn: true, content: '（内心：这次真的要辞职了）', time: '13:07' },
        ],
      },
      {
        id: 'zh-drama',
        theme: 'drama',
        messages: [
          { sender: '冷漠男', isOwn: false, content: '你走吧', time: '22:00' },
          { sender: '我', isOwn: true, content: '你说什么？', time: '22:01' },
          { sender: '冷漠男', isOwn: false, content: '我说，你走吧。咱们不合适', time: '22:01' },
          { sender: '我', isOwn: true, content: '三年了，你就这么对我说？', time: '22:03' },
          { sender: '冷漠男', isOwn: false, content: '对不起', time: '22:05' },
          { sender: '我', isOwn: true, content: '呵，好走不送', time: '22:10' },
          { sender: '冷漠男', isOwn: false, content: '等等……', time: '22:11' },
          { sender: '我', isOwn: true, content: '已读不回', time: '22:30' },
        ],
      },
    ],
    en: [
      {
        id: 'en-funny',
        theme: 'funny',
        messages: [
          { sender: 'Mike', isOwn: false, content: 'Boss says we need to stay late tonight', time: '6:00 PM' },
          { sender: 'Me', isOwn: true, content: 'Okay, noted.', time: '6:01 PM' },
          { sender: 'Mike', isOwn: false, content: "You're not mad?", time: '6:01 PM' },
          { sender: 'Me', isOwn: true, content: "Being mad won't change anything lol", time: '6:02 PM' },
          { sender: 'Mike', isOwn: false, content: 'True. Work hard and someday you\'ll be the boss', time: '6:03 PM' },
          { sender: 'Me', isOwn: true, content: 'Then I can make others stay late 😈', time: '6:03 PM' },
          { sender: 'Mike', isOwn: false, content: 'HAHAHAHAHA', time: '6:04 PM' },
        ],
      },
      {
        id: 'en-office',
        theme: 'office',
        messages: [
          { sender: 'Boss', isOwn: false, content: 'Is the presentation ready for this afternoon?', time: '1:00 PM' },
          { sender: 'Me', isOwn: true, content: 'Almost done, will finish by 2 PM for sure', time: '1:02 PM' },
          { sender: 'Boss', isOwn: false, content: 'Meeting has been moved to 1:30 PM', time: '1:05 PM' },
          { sender: 'Me', isOwn: true, content: '...Okay, on it right now', time: '1:05 PM' },
          { sender: 'Boss', isOwn: false, content: 'Thanks for your hard work', time: '1:06 PM' },
          { sender: 'Me', isOwn: true, content: 'No problem at all!', time: '1:06 PM' },
          { sender: 'Me', isOwn: true, content: '(internally: I quit after this)', time: '1:07 PM' },
        ],
      },
      {
        id: 'en-drama',
        theme: 'drama',
        messages: [
          { sender: 'Alex', isOwn: false, content: "You should go.", time: '10:00 PM' },
          { sender: 'Me', isOwn: true, content: "What did you just say?", time: '10:01 PM' },
          { sender: 'Alex', isOwn: false, content: "I said go. We're not right for each other.", time: '10:01 PM' },
          { sender: 'Me', isOwn: true, content: "Three years, and this is what you say to me?", time: '10:03 PM' },
          { sender: 'Alex', isOwn: false, content: "I'm sorry.", time: '10:05 PM' },
          { sender: 'Me', isOwn: true, content: "Fine. Don't bother saying goodbye.", time: '10:10 PM' },
          { sender: 'Alex', isOwn: false, content: "Wait—", time: '10:11 PM' },
          { sender: 'Me', isOwn: true, content: '[Seen 10:12 PM]', time: '10:30 PM' },
        ],
      },
    ],
  }

  function getTemplatesByLocale(locale: string, theme: string): Template | undefined {
    const localeTemplates = templates[locale] ?? templates['zh']
    return localeTemplates.find(t => t.theme === theme)
  }

  return { templates, getTemplatesByLocale }
}
