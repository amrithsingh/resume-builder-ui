// Resume Builder - Zod Validation Schemas
// Type-safe validation for all resume data structures

import { z } from 'zod'

/**
 * Personal Information Schema
 */
export const personalInfoSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long'),
  email: z.string().email('Invalid email address'),
  phone: z
    .string()
    .regex(/^\+?[\d\s\-().]+$/, 'Invalid phone number format')
    .optional()
    .or(z.literal('')),
  location: z.string().max(100, 'Location is too long').optional().or(z.literal('')),
  linkedin: z.string().url('Invalid LinkedIn URL').optional().or(z.literal('')),
  github: z.string().url('Invalid GitHub URL').optional().or(z.literal('')),
  portfolio: z.string().url('Invalid portfolio URL').optional().or(z.literal('')),
  website: z.string().url('Invalid website URL').optional().or(z.literal('')),
  summary: z.string().max(500, 'Summary must be under 500 characters').optional().or(z.literal('')),
})

/**
 * Experience Entry Schema
 */
export const experienceSchema = z.object({
  id: z.string(),
  company: z.string().min(1, 'Company name is required').max(100, 'Company name is too long'),
  position: z.string().min(1, 'Position title is required').max(100, 'Position title is too long'),
  location: z.string().max(100, 'Location is too long').optional().or(z.literal('')),
  startDate: z.string().regex(/^\d{4}-\d{2}$/, 'Invalid date format (use YYYY-MM)'),
  endDate: z
    .string()
    .regex(/^\d{4}-\d{2}$|^Present$/, 'Invalid date format (use YYYY-MM or Present)'),
  current: z.boolean().default(false),
  highlights: z.array(z.string().max(200, 'Highlight is too long')).default([]),
  description: z.string().max(300, 'Description is too long').optional().or(z.literal('')),
})

/**
 * Education Entry Schema
 */
export const educationSchema = z.object({
  id: z.string(),
  institution: z.string().min(1, 'Institution name is required').max(100, 'Institution name is too long'),
  degree: z.string().min(1, 'Degree is required').max(100, 'Degree is too long'),
  field: z.string().min(1, 'Field of study is required').max(100, 'Field is too long'),
  location: z.string().max(100, 'Location is too long').optional().or(z.literal('')),
  graduationDate: z.string().regex(/^\d{4}-\d{2}$/, 'Invalid date format (use YYYY-MM)'),
  gpa: z
    .number()
    .min(0.0, 'CGPA must be at least 0.0')
    .max(10.0, 'CGPA must be at most 10.0')
    .optional(),
  honors: z.array(z.string().max(100, 'Honor is too long')).default([]),
  coursework: z.array(z.string().max(100, 'Course name is too long')).default([]),
})

/**
 * Skill Category Schema
 */
export const skillCategorySchema = z.object({
  id: z.string(),
  category: z.string().min(1, 'Category name is required').max(50, 'Category name is too long'),
  skills: z.array(z.string().max(50, 'Skill name is too long')).min(1, 'At least one skill is required'),
})

/**
 * Project Entry Schema
 */
export const projectSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Project name is required').max(100, 'Project name is too long'),
  description: z.string().min(1, 'Project description is required').max(300, 'Description is too long'),
  url: z.string().url('Invalid project URL').optional().or(z.literal('')),
  technologies: z.array(z.string().max(30, 'Technology name is too long')).default([]),
  startDate: z
    .string()
    .regex(/^\d{4}-\d{2}$/, 'Invalid date format (use YYYY-MM)')
    .optional()
    .or(z.literal('')),
  endDate: z
    .string()
    .regex(/^\d{4}-\d{2}$|^Present$/, 'Invalid date format (use YYYY-MM or Present)')
    .optional()
    .or(z.literal('')),
  highlights: z.array(z.string().max(200, 'Highlight is too long')).default([]),
})

/**
 * Certification Entry Schema
 */
export const certificationSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Certification name is required').max(100, 'Name is too long'),
  issuer: z.string().min(1, 'Issuer is required').max(100, 'Issuer name is too long'),
  date: z.string().regex(/^\d{4}-\d{2}$/, 'Invalid date format (use YYYY-MM)'),
  expirationDate: z
    .string()
    .regex(/^\d{4}-\d{2}$/, 'Invalid date format (use YYYY-MM)')
    .optional()
    .or(z.literal('')),
  credentialId: z.string().max(100, 'Credential ID is too long').optional().or(z.literal('')),
  url: z.string().url('Invalid URL').optional().or(z.literal('')),
})

/**
 * Award Entry Schema
 */
export const awardSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Award title is required').max(100, 'Title is too long'),
  issuer: z.string().min(1, 'Issuer is required').max(100, 'Issuer name is too long'),
  date: z.string().regex(/^\d{4}-\d{2}$/, 'Invalid date format (use YYYY-MM)'),
  description: z.string().max(200, 'Description is too long').optional().or(z.literal('')),
})

/**
 * Section Configuration Schema
 */
export const sectionConfigSchema = z.object({
  id: z.string(),
  type: z.enum([
    'personalInfo',
    'summary',
    'experience',
    'education',
    'skills',
    'projects',
    'certifications',
    'awards',
  ]),
  enabled: z.boolean(),
  order: z.number().int().min(0),
  title: z.string().min(1).max(50),
})

/**
 * Theme Configuration Schema
 */
export const themeConfigSchema = z.object({
  colorScheme: z.enum(['mocha', 'lavender', 'navy', 'vibrant', 'custom']),
  primaryColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid color format (use #RRGGBB)'),
  accentColor: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid color format (use #RRGGBB)'),
  fontFamily: z.enum(['helvetica', 'garamond', 'calibri', 'arial', 'georgia']),
  fontSize: z.number().int().min(10).max(14),
  spacing: z.enum(['tight', 'moderate', 'spacious']),
})

/**
 * Complete Resume Schema
 */
export const resumeSchema = z.object({
  id: z.string(),
  personalInfo: personalInfoSchema,
  experience: z.array(experienceSchema).default([]),
  education: z.array(educationSchema).default([]),
  skills: z.array(skillCategorySchema).default([]),
  projects: z.array(projectSchema).default([]),
  certifications: z.array(certificationSchema).default([]),
  awards: z.array(awardSchema).default([]),
  template: z.enum(['modern', 'professional', 'minimal', 'creative', 'executive']),
  theme: themeConfigSchema,
  sections: z.array(sectionConfigSchema).default([]),
  createdAt: z.string(),
  updatedAt: z.string(),
})

/**
 * Type inference from schemas
 */
export type PersonalInfoFormData = z.infer<typeof personalInfoSchema>
export type ExperienceFormData = z.infer<typeof experienceSchema>
export type EducationFormData = z.infer<typeof educationSchema>
export type SkillCategoryFormData = z.infer<typeof skillCategorySchema>
export type ProjectFormData = z.infer<typeof projectSchema>
export type CertificationFormData = z.infer<typeof certificationSchema>
export type AwardFormData = z.infer<typeof awardSchema>
export type ThemeConfigFormData = z.infer<typeof themeConfigSchema>
export type ResumeFormData = z.infer<typeof resumeSchema>
