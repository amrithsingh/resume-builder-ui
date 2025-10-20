// Resume Builder - Theme Presets
// Pre-configured color schemes and theme settings

import type { ThemeConfig } from '@/types/resume'

/**
 * Theme Preset Metadata
 */
export interface ThemePresetMeta {
  config: ThemeConfig
  name: string
  description: string
}

/**
 * 2025 Color Scheme Presets
 */
export const THEME_PRESETS: Record<string, ThemePresetMeta> = {
  mocha: {
    config: {
      colorScheme: 'mocha',
      primaryColor: '#6B5B4F', // Mocha 500
      accentColor: '#433831', // Mocha 700
      fontFamily: 'helvetica',
      fontSize: 11,
      spacing: 'moderate',
    },
    name: 'Mocha Mousse',
    description: 'Warm, earthy tones (Pantone 2025 Color of the Year)',
  },
  lavender: {
    config: {
      colorScheme: 'lavender',
      primaryColor: '#8B5CF6', // Lavender 500
      accentColor: '#6D28D9', // Lavender 700
      fontFamily: 'garamond',
      fontSize: 11,
      spacing: 'moderate',
    },
    name: 'Digital Lavender',
    description: 'Modern purple with creative energy',
  },
  navy: {
    config: {
      colorScheme: 'navy',
      primaryColor: '#1E3A8A', // Blue 900
      accentColor: '#3B82F6', // Blue 500
      fontFamily: 'calibri',
      fontSize: 11,
      spacing: 'moderate',
    },
    name: 'Professional Navy',
    description: 'Classic corporate elegance',
  },
  vibrant: {
    config: {
      colorScheme: 'vibrant',
      primaryColor: '#DC2626', // Red 600
      accentColor: '#F59E0B', // Amber 500
      fontFamily: 'arial',
      fontSize: 11,
      spacing: 'moderate',
    },
    name: 'Vibrant Modern',
    description: 'Bold colors for creative roles',
  },
}

/**
 * Font Family Options
 */
export const FONT_OPTIONS = [
  { value: 'helvetica', label: 'Helvetica', category: 'Sans-serif' },
  { value: 'calibri', label: 'Calibri', category: 'Sans-serif' },
  { value: 'arial', label: 'Arial', category: 'Sans-serif' },
  { value: 'garamond', label: 'Garamond', category: 'Serif' },
  { value: 'georgia', label: 'Georgia', category: 'Serif' },
] as const

/**
 * Spacing Presets
 */
export const SPACING_PRESETS = {
  tight: {
    margin: '0.5in',
    sectionSpacing: '0.25rem',
    lineHeight: 1.3,
  },
  moderate: {
    margin: '0.75in',
    sectionSpacing: '0.5rem',
    lineHeight: 1.5,
  },
  spacious: {
    margin: '1in',
    sectionSpacing: '0.75rem',
    lineHeight: 1.6,
  },
} as const
