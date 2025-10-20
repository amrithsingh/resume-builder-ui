// Resume Builder - Spacing Controls Component
// Layout spacing customization (tight/moderate/spacious)

'use client'

import { useResumeStore } from '@/lib/store/resume-store'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Check, AlignLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { SpacingPreset } from '@/types/resume'

/**
 * Spacing presets for layout control
 * Affects margins, line height, and section spacing
 */
const SPACING_PRESETS = [
  {
    value: 'tight',
    label: 'Tight',
    description: 'Maximum content, minimal spacing',
    margins: '0.5in',
    lineHeight: 1.3,
    sectionSpacing: '12px',
  },
  {
    value: 'moderate',
    label: 'Moderate',
    description: 'Balanced spacing (recommended)',
    margins: '0.75in',
    lineHeight: 1.5,
    sectionSpacing: '16px',
  },
  {
    value: 'spacious',
    label: 'Spacious',
    description: 'Maximum readability, generous spacing',
    margins: '1in',
    lineHeight: 1.6,
    sectionSpacing: '20px',
  },
] as const

/**
 * Spacing controls component
 * Allows users to customize layout density
 */
export function SpacingControls() {
  const { theme, updateTheme } = useResumeStore()

  const handleSpacingChange = (spacing: string) => {
    updateTheme({ spacing: spacing as SpacingPreset })
  }

  const currentPreset = SPACING_PRESETS.find((p) => p.value === theme.spacing) || SPACING_PRESETS[1]

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-lg font-bold text-purple-700 flex items-center gap-2">
          <AlignLeft className="h-5 w-5" />
          Layout Spacing
        </Label>
        <p className="text-sm text-gray-600 mt-1">
          Control content density and white space
        </p>
      </div>

      {/* Spacing Presets - Compact Grid */}
      <div className="grid grid-cols-3 gap-3">
        {SPACING_PRESETS.map((preset) => {
          const isSelected = theme.spacing === preset.value

          return (
            <button
              key={preset.value}
              className={cn(
                'p-4 rounded-lg border-2 transition-all text-left relative',
                isSelected
                  ? 'bg-purple-50 border-purple-500 shadow-md'
                  : 'border-gray-200 hover:border-purple-300 hover:shadow-sm'
              )}
              onClick={() => handleSpacingChange(preset.value)}
            >
              {isSelected && (
                <div className="absolute top-2 right-2 bg-purple-600 rounded-full p-1">
                  <Check className="h-3 w-3 text-white" />
                </div>
              )}

              {/* Preset Name */}
              <div className={cn(
                "font-bold text-sm mb-1",
                isSelected ? 'text-purple-700' : 'text-gray-900'
              )}>
                {preset.label}
              </div>

              {/* Description */}
              <p className="text-xs text-gray-600 mb-2">
                {preset.description}
              </p>

              {/* Key Stats */}
              <div className="flex flex-col gap-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500">Margins:</span>
                  <span className="font-mono font-semibold text-purple-600">{preset.margins}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Line:</span>
                  <span className="font-mono font-semibold text-purple-600">{preset.lineHeight}</span>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Compact Tip */}
      <div className="text-xs text-gray-600 p-3 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg">
        <p className="font-semibold text-purple-700 mb-1">💡 Quick Tip</p>
        <p>
          <strong>Moderate</strong> works best for most resumes. Use <strong>Tight</strong> for extensive content, <strong>Spacious</strong> for better readability.
        </p>
      </div>
    </div>
  )
}
