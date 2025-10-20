// Resume Builder - Template Constants
// Template definitions and metadata

import type { Template } from '@/types/resume'

/**
 * Available Resume Templates
 */
export const TEMPLATES: Template[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Contemporary design with bold sections and optimal white space. Perfect for tech and creative roles.',
    preview: '/images/template-previews/modern.png',
    category: 'ats',
    features: ['ATS-Friendly', 'Clean Layout', 'Modern Typography', 'Single Column'],
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Traditional corporate layout with serif headings. Ideal for business and finance positions.',
    preview: '/images/template-previews/professional.png',
    category: 'ats',
    features: ['ATS-Friendly', 'Conservative Design', 'Serif Fonts', 'Traditional'],
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Ultra-clean design with maximum simplicity. Great for any industry seeking elegance.',
    preview: '/images/template-previews/minimal.png',
    category: 'ats',
    features: ['ATS-Friendly', 'Minimalist', 'Spacious Layout', 'Subtle Accents'],
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Sophisticated layout for senior-level positions. Emphasizes achievements and leadership.',
    preview: '/images/template-previews/executive.png',
    category: 'ats',
    features: ['ATS-Friendly', 'Elegant Typography', 'High-Impact', 'Achievement Focus'],
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Eye-catching design for creative professionals. Note: May not be ATS-compatible.',
    preview: '/images/template-previews/creative.png',
    category: 'creative',
    features: ['Creative Design', 'Visual Interest', 'Color Accents', 'Unique Layout'],
  },
]

/**
 * Get template by ID
 */
export function getTemplateById(id: string): Template | undefined {
  return TEMPLATES.find((template) => template.id === id)
}

/**
 * Get ATS-friendly templates
 */
export function getATSTemplates(): Template[] {
  return TEMPLATES.filter((template) => template.category === 'ats')
}

/**
 * Get creative templates
 */
export function getCreativeTemplates(): Template[] {
  return TEMPLATES.filter((template) => template.category === 'creative')
}
