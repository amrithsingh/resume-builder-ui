// Resume Builder - Type Definitions
// Comprehensive TypeScript interfaces for all resume data structures

/**
 * Personal Information Section
 */
export interface PersonalInfo {
  fullName: string
  email: string
  phone?: string
  location?: string
  linkedin?: string
  github?: string
  portfolio?: string
  website?: string
  summary?: string
}

/**
 * Work Experience Entry
 */
export interface Experience {
  id: string
  company: string
  position: string
  location?: string
  startDate: string // Format: YYYY-MM
  endDate: string // Format: YYYY-MM or 'Present'
  current: boolean
  highlights: string[] // Achievement bullet points
  description?: string
}

/**
 * Education Entry
 */
export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  location?: string
  graduationDate: string // Format: YYYY-MM
  gpa?: number // 0.0 - 4.0
  honors?: string[]
  coursework?: string[]
}

/**
 * Skill Category
 */
export interface SkillCategory {
  id: string
  category: string
  skills: string[]
}

/**
 * Project Entry (Optional Section)
 */
export interface Project {
  id: string
  name: string
  description: string
  url?: string
  technologies: string[]
  startDate?: string
  endDate?: string
  highlights: string[]
}

/**
 * Certification Entry (Optional Section)
 */
export interface Certification {
  id: string
  name: string
  issuer: string
  date: string
  expirationDate?: string
  credentialId?: string
  url?: string
}

/**
 * Award Entry (Optional Section)
 */
export interface Award {
  id: string
  title: string
  issuer: string
  date: string
  description?: string
}

/**
 * Section Configuration for enabling/disabling and reordering
 */
export interface SectionConfig {
  id: string
  type: SectionType
  enabled: boolean
  order: number
  title: string
}

/**
 * Available Section Types
 */
export type SectionType =
  | 'personalInfo'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'awards'

/**
 * Complete Resume Data Structure
 */
export interface Resume {
  id: string
  personalInfo: PersonalInfo
  experience: Experience[]
  education: Education[]
  skills: SkillCategory[]
  projects: Project[]
  certifications: Certification[]
  awards: Award[]
  template: TemplateId
  theme: ThemeConfig
  sections: SectionConfig[]
  createdAt: string
  updatedAt: string
}

/**
 * Template Identifiers
 */
export type TemplateId = 'modern' | 'professional' | 'minimal' | 'creative' | 'executive'

/**
 * Template Definition
 */
export interface Template {
  id: TemplateId
  name: string
  description: string
  preview: string
  category: 'ats' | 'creative'
  features: string[]
}

/**
 * Theme Configuration
 */
export interface ThemeConfig {
  colorScheme: ColorScheme
  primaryColor: string
  accentColor: string
  fontFamily: FontFamily
  fontSize: number // 10-14 pt
  spacing: SpacingPreset
}

/**
 * Available Color Schemes
 */
export type ColorScheme = 'mocha' | 'lavender' | 'navy' | 'vibrant' | 'custom'

/**
 * Available Font Families
 */
export type FontFamily = 'helvetica' | 'garamond' | 'calibri' | 'arial' | 'georgia'

/**
 * Spacing Presets
 */
export type SpacingPreset = 'tight' | 'moderate' | 'spacious'

/**
 * Application State
 */
export interface AppState {
  currentView: 'edit' | 'preview'
  zoomLevel: number // 50-200
  activeSection: SectionType | null
  isSaving: boolean
  lastSaved: string | null
  hasUnsavedChanges: boolean
}

/**
 * Form Field Error
 */
export interface FieldError {
  field: string
  message: string
}

/**
 * Validation Result
 */
export interface ValidationResult {
  isValid: boolean
  errors: FieldError[]
}
