// PDF Export Hook
// Handle PDF generation and download

import { useState } from 'react'

export function usePDFExport() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const exportPDF = async (generatePDF: () => Promise<Blob>, fileName: string) => {
    setIsGenerating(true)
    setError(null)

    try {
      // Generate PDF blob
      const blob = await generatePDF()

      // Create download link
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = fileName
      link.click()

      // Cleanup
      URL.revokeObjectURL(url)

      setIsGenerating(false)
      return { success: true }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate PDF'
      setError(errorMessage)
      setIsGenerating(false)
      return { success: false, error: errorMessage }
    }
  }

  return {
    exportPDF,
    isGenerating,
    error,
  }
}
