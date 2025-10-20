// Resume Builder - Font Selector Component
// Professional font selection with size controls

'use client'

import { useResumeStore } from '@/lib/store/resume-store'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Minus, Plus, Type } from 'lucide-react'
import type { FontFamily } from '@/types/resume'

/**
 * Available professional fonts
 * ATS-optimized with wide compatibility
 */
const FONTS = [
  { value: 'helvetica', label: 'Helvetica', description: 'Modern, clean sans-serif' },
  { value: 'arial', label: 'Arial', description: 'Universal sans-serif' },
  { value: 'calibri', label: 'Calibri', description: 'Modern, readable sans-serif' },
  { value: 'garamond', label: 'Garamond', description: 'Classic, elegant serif' },
  { value: 'georgia', label: 'Georgia', description: 'Web-optimized serif' },
] as const

const FONT_SIZES = [9, 10, 11, 12, 13, 14] as const

/**
 * Font selector component
 * Allows users to customize typography with professional fonts
 */
export function FontSelector() {
  const { theme, updateTheme } = useResumeStore()

  const handleFontChange = (fontFamily: string) => {
    updateTheme({ fontFamily: fontFamily as FontFamily })
  }

  const handleSizeChange = (delta: number) => {
    const currentSize = theme.fontSize || 11
    const newSize = Math.max(9, Math.min(14, currentSize + delta))
    updateTheme({ fontSize: newSize })
  }

  const currentFont = FONTS.find((f) => f.value === theme.fontFamily) || FONTS[0]

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-lg font-bold text-purple-700 flex items-center gap-2">
          <Type className="h-5 w-5" />
          Typography
        </Label>
        <p className="text-sm text-gray-600 mt-1">
          Choose professional fonts optimized for ATS compatibility
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Font Family */}
        <div className="space-y-2">
          <Label htmlFor="font-family" className="text-sm font-semibold text-gray-700">Font Family</Label>
          <Select
            value={theme.fontFamily}
            onValueChange={handleFontChange}
          >
            <SelectTrigger className="w-full border-2 border-purple-200 hover:border-purple-400 focus:ring-purple-500">
              <SelectValue placeholder="Select a font" />
            </SelectTrigger>
            <SelectContent className="z-[9999] bg-white border-2 border-purple-300 shadow-2xl max-h-[300px]">
              {FONTS.map((font) => (
                <SelectItem key={font.value} value={font.value} className="hover:bg-purple-50 cursor-pointer">
                  <div className="flex flex-col py-1">
                    <span className="font-semibold text-gray-900">{font.label}</span>
                    <span className="text-xs text-gray-500">{font.description}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Font Size */}
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-gray-700">Font Size</Label>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSizeChange(-1)}
              disabled={theme.fontSize === 9}
              aria-label="Decrease font size"
              className="border-2 border-purple-200 hover:bg-purple-50 hover:border-purple-400 disabled:opacity-50"
            >
              <Minus className="h-4 w-4 text-purple-600" />
            </Button>

            <div className="flex-1 text-center px-4 py-2 border-2 border-purple-200 rounded-md bg-purple-50">
              <span className="text-lg font-bold text-purple-700">{theme.fontSize || 11}pt</span>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSizeChange(1)}
              disabled={theme.fontSize === 14}
              aria-label="Increase font size"
              className="border-2 border-purple-200 hover:bg-purple-50 hover:border-purple-400 disabled:opacity-50"
            >
              <Plus className="h-4 w-4 text-purple-600" />
            </Button>
          </div>
          <p className="text-xs text-gray-500">
            Recommended: 10-12pt for optimal readability
          </p>
        </div>
      </div>

      {/* Preview */}
      <div className="p-4 border-2 border-purple-200 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50">
        <p className="text-sm font-semibold text-purple-700 mb-2">Preview</p>
        <div
          className="bg-white p-3 rounded border border-purple-100"
          style={{
            fontFamily: currentFont.value === 'helvetica' ? 'Helvetica, Arial, sans-serif' :
                       currentFont.value === 'arial' ? 'Arial, sans-serif' :
                       currentFont.value === 'calibri' ? 'Calibri, sans-serif' :
                       currentFont.value === 'garamond' ? 'Garamond, serif' :
                       'Georgia, serif',
            fontSize: `${theme.fontSize || 11}pt`,
          }}
        >
          <p className="font-bold mb-1">The quick brown fox jumps over the lazy dog</p>
          <p className="text-sm">0123456789</p>
        </div>
      </div>
    </div>
  )
}
