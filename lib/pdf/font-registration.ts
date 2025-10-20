// PDF Font Registration
// Register custom fonts for @react-pdf/renderer

import { Font } from '@react-pdf/renderer'

/**
 * Register fonts for PDF export
 * Note: Using built-in fonts to ensure ATS compatibility
 */
export function registerPDFFont() {
  // @react-pdf/renderer has built-in support for these standard fonts:
  // - Helvetica (default)
  // - Times-Roman
  // - Courier
  // These are ATS-friendly and don't require external font files

  // If custom fonts are needed in the future, uncomment and add font files:
  /*
  Font.register({
    family: 'Garamond',
    fonts: [
      { src: '/fonts/Garamond-Regular.ttf' },
      { src: '/fonts/Garamond-Bold.ttf', fontWeight: 'bold' },
      { src: '/fonts/Garamond-Italic.ttf', fontStyle: 'italic' },
    ],
  })

  Font.register({
    family: 'Calibri',
    fonts: [
      { src: '/fonts/Calibri-Regular.ttf' },
      { src: '/fonts/Calibri-Bold.ttf', fontWeight: 'bold' },
      { src: '/fonts/Calibri-Italic.ttf', fontStyle: 'italic' },
    ],
  })
  */

  // For now, we use standard fonts that are universally supported
  console.log('Using standard PDF fonts (Helvetica, Times-Roman, Courier) for ATS compatibility')
}

/**
 * Font family mapping from theme config to PDF fonts
 */
export const PDF_FONT_MAPPING = {
  helvetica: 'Helvetica',
  garamond: 'Times-Roman', // Fallback to Times for ATS compatibility
  calibri: 'Helvetica', // Fallback to Helvetica for ATS compatibility
  arial: 'Helvetica',
  georgia: 'Times-Roman',
} as const

/**
 * Get PDF-safe font family
 */
export function getPDFFont(fontFamily: string): string {
  return PDF_FONT_MAPPING[fontFamily as keyof typeof PDF_FONT_MAPPING] || 'Helvetica'
}
