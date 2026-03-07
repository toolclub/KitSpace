import { ref } from 'vue'
import html2canvas from 'html2canvas'

export function useExport() {
  const isExporting = ref(false)

  async function exportImage(element: HTMLElement, format: 'png' | 'jpeg' = 'png') {
    isExporting.value = true
    try {
      const canvas = await html2canvas(element, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
        logging: false,
      })

      const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png'
      const ext = format === 'jpeg' ? 'jpg' : 'png'
      const dataUrl = canvas.toDataURL(mimeType, 0.95)

      const link = document.createElement('a')
      link.download = `fakechat_${Date.now()}.${ext}`
      link.href = dataUrl
      link.click()
    } finally {
      isExporting.value = false
    }
  }

  return { isExporting, exportImage }
}
