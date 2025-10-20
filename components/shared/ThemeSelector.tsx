'use client'

// Theme Selector Component
// Allow users to select from 2025 color schemes

import { useResumeStore } from '@/lib/store/resume-store'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Check } from 'lucide-react'
import { THEME_PRESETS } from '@/lib/constants/theme-presets'
import { cn } from '@/lib/utils'

export function ThemeSelector() {
  const { theme, updateTheme } = useResumeStore()

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-lg font-bold text-purple-700">Color Theme</Label>
        <p className="text-sm text-gray-600 mt-1">
          Choose from 2025's trending professional color palettes
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {Object.entries(THEME_PRESETS).map(([key, preset]) => {
          const isSelected = theme.colorScheme === key

          return (
            <button
              key={key}
              className={cn(
                'h-auto flex flex-col items-start p-4 relative rounded-lg transition-all border-2',
                isSelected
                  ? 'bg-purple-50 border-purple-500 shadow-md'
                  : 'border-gray-200 hover:border-purple-300 hover:shadow-sm'
              )}
              onClick={() => {
                updateTheme(preset.config)
              }}
            >
              {isSelected && (
                <div className="absolute top-2 right-2 bg-purple-600 rounded-full p-1">
                  <Check className="h-3 w-3 text-white" />
                </div>
              )}

              {/* Theme Name */}
              <div className={cn(
                "font-semibold text-sm mb-2",
                isSelected ? 'text-purple-700' : 'text-gray-900'
              )}>
                {preset.name}
              </div>

              {/* Color Swatches */}
              <div className="flex gap-2 w-full">
                <div
                  className="h-8 flex-1 rounded border shadow-sm"
                  style={{ backgroundColor: preset.config.primaryColor }}
                  title="Primary"
                />
                <div
                  className="h-8 flex-1 rounded border shadow-sm"
                  style={{ backgroundColor: preset.config.accentColor }}
                  title="Accent"
                />
                <div
                  className="h-8 flex-1 rounded border border-gray-300 shadow-sm bg-white"
                  title="Background"
                />
              </div>

              {/* Description */}
              <p className="text-xs text-gray-600 mt-2 text-left">
                {preset.description}
              </p>
            </button>
          )
        })}
      </div>
    </div>
  )
}
