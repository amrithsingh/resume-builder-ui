// Resume Builder - Color Picker Component
// Custom color selection with preset colors

'use client'

import { useState } from 'react'
import { useResumeStore } from '@/lib/store/resume-store'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Professional color palette
 * Curated colors that work well for resumes
 */
const PRESET_COLORS = {
  primary: [
    { value: '#6B5B4F', label: 'Mocha Mousse' },
    { value: '#9FA8DA', label: 'Digital Lavender' },
    { value: '#1E3A8A', label: 'Professional Navy' },
    { value: '#0891B2', label: 'Vibrant Cyan' },
    { value: '#059669', label: 'Professional Green' },
    { value: '#DC2626', label: 'Bold Red' },
  ],
  accent: [
    { value: '#433831', label: 'Dark Mocha' },
    { value: '#7986CB', label: 'Deep Lavender' },
    { value: '#1E40AF', label: 'Deep Navy' },
    { value: '#0E7490', label: 'Deep Cyan' },
    { value: '#047857', label: 'Deep Green' },
    { value: '#B91C1C', label: 'Deep Red' },
  ],
  neutral: [
    { value: '#1F2937', label: 'Charcoal' },
    { value: '#374151', label: 'Slate Gray' },
    { value: '#4B5563', label: 'Medium Gray' },
    { value: '#6B7280', label: 'Cool Gray' },
  ],
}

interface ColorPickerProps {
  type: 'primary' | 'accent'
  label: string
  description?: string
}

/**
 * Color picker component
 * Allows users to customize theme colors
 */
export function ColorPicker({ type, label, description }: ColorPickerProps) {
  const { theme, updateTheme } = useResumeStore()
  const [customColor, setCustomColor] = useState('')

  const currentColor = type === 'primary' ? theme.primaryColor : theme.accentColor
  const presetColors = type === 'primary' ? PRESET_COLORS.primary : PRESET_COLORS.accent

  const handleColorChange = (color: string) => {
    if (type === 'primary') {
      updateTheme({ primaryColor: color })
    } else {
      updateTheme({ accentColor: color })
    }
  }

  const handleCustomColorSubmit = () => {
    if (customColor && /^#[0-9A-F]{6}$/i.test(customColor)) {
      handleColorChange(customColor)
      setCustomColor('')
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <Label className="text-base font-semibold text-purple-700">{label}</Label>
        {description && (
          <p className="text-xs text-gray-600 mt-0.5">{description}</p>
        )}
      </div>

      {/* Preset Colors */}
      <div className="grid grid-cols-6 gap-2">
        {presetColors.map((color) => {
          const isSelected = currentColor === color.value

          return (
            <button
              key={color.value}
              className={cn(
                'w-full aspect-square rounded-md transition-all relative',
                isSelected
                  ? 'ring-2 ring-purple-500 ring-offset-2 scale-105 shadow-lg'
                  : 'hover:ring-2 hover:ring-purple-300 hover:scale-105'
              )}
              style={{ backgroundColor: color.value }}
              onClick={() => handleColorChange(color.value)}
              title={color.label}
              aria-label={`Select ${color.label}`}
            >
              {isSelected && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Check className="h-4 w-4 text-white drop-shadow-md" />
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* Current Color Display with Custom Input */}
      <div className="flex items-center gap-2 p-2 border-2 border-purple-200 rounded-lg bg-purple-50">
        <div
          className="w-10 h-10 rounded border-2 border-white shadow-md flex-shrink-0"
          style={{ backgroundColor: currentColor }}
        />
        <Input
          type="text"
          placeholder="#1E3A8A"
          value={customColor || currentColor}
          onChange={(e) => setCustomColor(e.target.value.toUpperCase())}
          onBlur={handleCustomColorSubmit}
          onKeyDown={(e) => e.key === 'Enter' && handleCustomColorSubmit()}
          maxLength={7}
          className="font-mono text-sm h-8 border-purple-300 focus:border-purple-500"
        />
      </div>

      {/* Neutral Colors (only for primary) */}
      {type === 'primary' && (
        <div>
          <Label className="text-sm text-gray-600 mb-2 block">Neutral Tones</Label>
          <div className="grid grid-cols-4 gap-2">
            {PRESET_COLORS.neutral.map((color) => {
              const isSelected = currentColor === color.value

              return (
                <button
                  key={color.value}
                  className={cn(
                    'w-full aspect-square rounded-md transition-all relative',
                    isSelected
                      ? 'ring-2 ring-purple-500 ring-offset-2 scale-105 shadow-lg'
                      : 'hover:ring-2 hover:ring-purple-300 hover:scale-105'
                  )}
                  style={{ backgroundColor: color.value }}
                  onClick={() => handleColorChange(color.value)}
                  title={color.label}
                  aria-label={`Select ${color.label}`}
                >
                  {isSelected && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Check className="h-4 w-4 text-white drop-shadow-md" />
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
