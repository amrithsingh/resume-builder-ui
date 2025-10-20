// Resume Builder - Zustand State Management Store
// Global state management with localStorage persistence

import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { nanoid } from 'nanoid'
import type {
  Resume,
  PersonalInfo,
  Experience,
  Education,
  SkillCategory,
  Project,
  Certification,
  Award,
  TemplateId,
  ThemeConfig,
  SectionConfig,
  AppState,
  SectionType,
} from '@/types/resume'

/**
 * Resume Store State Interface
 */
interface ResumeState extends Resume, AppState {
  // Actions - Personal Info
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void

  // Actions - Experience
  addExperience: (experience: Omit<Experience, 'id'>) => void
  updateExperience: (id: string, updates: Partial<Experience>) => void
  deleteExperience: (id: string) => void
  reorderExperience: (startIndex: number, endIndex: number) => void

  // Actions - Education
  addEducation: (education: Omit<Education, 'id'>) => void
  updateEducation: (id: string, updates: Partial<Education>) => void
  deleteEducation: (id: string) => void
  reorderEducation: (startIndex: number, endIndex: number) => void

  // Actions - Skills
  addSkillCategory: (category: Omit<SkillCategory, 'id'>) => void
  updateSkillCategory: (id: string, updates: Partial<SkillCategory>) => void
  deleteSkillCategory: (id: string) => void

  // Actions - Projects
  addProject: (project: Omit<Project, 'id'>) => void
  updateProject: (id: string, updates: Partial<Project>) => void
  deleteProject: (id: string) => void

  // Actions - Certifications
  addCertification: (cert: Omit<Certification, 'id'>) => void
  updateCertification: (id: string, updates: Partial<Certification>) => void
  deleteCertification: (id: string) => void

  // Actions - Awards
  addAward: (award: Omit<Award, 'id'>) => void
  updateAward: (id: string, updates: Partial<Award>) => void
  deleteAward: (id: string) => void

  // Actions - Template & Theme
  setTemplate: (template: TemplateId) => void
  updateTheme: (theme: Partial<ThemeConfig>) => void

  // Actions - Sections
  updateSectionConfig: (id: string, updates: Partial<SectionConfig>) => void
  toggleSection: (id: string) => void
  reorderSections: (startIndex: number, endIndex: number) => void

  // Actions - App State
  setCurrentView: (view: 'edit' | 'preview') => void
  setZoomLevel: (level: number) => void
  setActiveSection: (section: SectionType | null) => void
  markSaved: () => void
  markUnsaved: () => void

  resetResume: () => void
  loadSampleData: () => void
}

/**
 * Default Theme Configuration
 */
const defaultTheme: ThemeConfig = {
  colorScheme: 'mocha',
  primaryColor: '#6B5B4F', // Mocha 500
  accentColor: '#8B5CF6', // Lavender 500
  fontFamily: 'helvetica',
  fontSize: 11,
  spacing: 'moderate',
}

/**
 * Default Section Configuration
 */
const defaultSections: SectionConfig[] = [
  { id: nanoid(), type: 'personalInfo', enabled: true, order: 0, title: 'Contact Information' },
  { id: nanoid(), type: 'summary', enabled: false, order: 1, title: 'Professional Summary' },
  { id: nanoid(), type: 'experience', enabled: true, order: 2, title: 'Work Experience' },
  { id: nanoid(), type: 'education', enabled: true, order: 3, title: 'Education' },
  { id: nanoid(), type: 'skills', enabled: true, order: 4, title: 'Skills' },
  { id: nanoid(), type: 'projects', enabled: false, order: 5, title: 'Projects' },
  { id: nanoid(), type: 'certifications', enabled: false, order: 6, title: 'Certifications' },
  { id: nanoid(), type: 'awards', enabled: false, order: 7, title: 'Awards' },
]

/**
 * Initial Resume State
 */
const initialState: Omit<
  ResumeState,
  keyof Pick<
    ResumeState,
    | 'updatePersonalInfo'
    | 'addExperience'
    | 'updateExperience'
    | 'deleteExperience'
    | 'reorderExperience'
    | 'addEducation'
    | 'updateEducation'
    | 'deleteEducation'
    | 'reorderEducation'
    | 'addSkillCategory'
    | 'updateSkillCategory'
    | 'deleteSkillCategory'
    | 'addProject'
    | 'updateProject'
    | 'deleteProject'
    | 'addCertification'
    | 'updateCertification'
    | 'deleteCertification'
    | 'addAward'
    | 'updateAward'
    | 'deleteAward'
    | 'setTemplate'
    | 'updateTheme'
    | 'updateSectionConfig'
    | 'toggleSection'
    | 'reorderSections'
    | 'setCurrentView'
    | 'setZoomLevel'
    | 'setActiveSection'
    | 'markSaved'
    | 'markUnsaved'
    | 'resetResume'
    | 'loadSampleData'
  >
> = {
  id: nanoid(),
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    portfolio: '',
    website: '',
    summary: '',
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  awards: [],
  template: 'modern',
  theme: defaultTheme,
  sections: defaultSections,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  currentView: 'edit',
  zoomLevel: 100,
  activeSection: null,
  isSaving: false,
  lastSaved: null,
  hasUnsavedChanges: false,
}

/**
 * Resume Store with Zustand + Immer + Persistence
 */
export const useResumeStore = create<ResumeState>()(
  devtools(
    persist(
      immer((set) => ({
        ...initialState,

        // Personal Info Actions
        updatePersonalInfo: (info) =>
          set((state) => {
            state.personalInfo = { ...state.personalInfo, ...info }
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        // Experience Actions
        addExperience: (experience) =>
          set((state) => {
            state.experience.push({ ...experience, id: nanoid() })
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        updateExperience: (id, updates) =>
          set((state) => {
            const index = state.experience.findIndex((exp) => exp.id === id)
            if (index !== -1) {
              state.experience[index] = { ...state.experience[index], ...updates }
              state.updatedAt = new Date().toISOString()
              state.hasUnsavedChanges = true
            }
          }),

        deleteExperience: (id) =>
          set((state) => {
            state.experience = state.experience.filter((exp) => exp.id !== id)
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        reorderExperience: (startIndex, endIndex) =>
          set((state) => {
            const [removed] = state.experience.splice(startIndex, 1)
            state.experience.splice(endIndex, 0, removed)
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        // Education Actions
        addEducation: (education) =>
          set((state) => {
            state.education.push({ ...education, id: nanoid() })
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        updateEducation: (id, updates) =>
          set((state) => {
            const index = state.education.findIndex((edu) => edu.id === id)
            if (index !== -1) {
              state.education[index] = { ...state.education[index], ...updates }
              state.updatedAt = new Date().toISOString()
              state.hasUnsavedChanges = true
            }
          }),

        deleteEducation: (id) =>
          set((state) => {
            state.education = state.education.filter((edu) => edu.id !== id)
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        reorderEducation: (startIndex, endIndex) =>
          set((state) => {
            const [removed] = state.education.splice(startIndex, 1)
            state.education.splice(endIndex, 0, removed)
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        // Skills Actions
        addSkillCategory: (category) =>
          set((state) => {
            state.skills.push({ ...category, id: nanoid() })
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        updateSkillCategory: (id, updates) =>
          set((state) => {
            const index = state.skills.findIndex((cat) => cat.id === id)
            if (index !== -1) {
              state.skills[index] = { ...state.skills[index], ...updates }
              state.updatedAt = new Date().toISOString()
              state.hasUnsavedChanges = true
            }
          }),

        deleteSkillCategory: (id) =>
          set((state) => {
            state.skills = state.skills.filter((cat) => cat.id !== id)
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        // Projects Actions
        addProject: (project) =>
          set((state) => {
            state.projects.push({ ...project, id: nanoid() })
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        updateProject: (id, updates) =>
          set((state) => {
            const index = state.projects.findIndex((proj) => proj.id === id)
            if (index !== -1) {
              state.projects[index] = { ...state.projects[index], ...updates }
              state.updatedAt = new Date().toISOString()
              state.hasUnsavedChanges = true
            }
          }),

        deleteProject: (id) =>
          set((state) => {
            state.projects = state.projects.filter((proj) => proj.id !== id)
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        // Certifications Actions
        addCertification: (cert) =>
          set((state) => {
            state.certifications.push({ ...cert, id: nanoid() })
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        updateCertification: (id, updates) =>
          set((state) => {
            const index = state.certifications.findIndex((cert) => cert.id === id)
            if (index !== -1) {
              state.certifications[index] = { ...state.certifications[index], ...updates }
              state.updatedAt = new Date().toISOString()
              state.hasUnsavedChanges = true
            }
          }),

        deleteCertification: (id) =>
          set((state) => {
            state.certifications = state.certifications.filter((cert) => cert.id !== id)
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        // Awards Actions
        addAward: (award) =>
          set((state) => {
            state.awards.push({ ...award, id: nanoid() })
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        updateAward: (id, updates) =>
          set((state) => {
            const index = state.awards.findIndex((award) => award.id === id)
            if (index !== -1) {
              state.awards[index] = { ...state.awards[index], ...updates }
              state.updatedAt = new Date().toISOString()
              state.hasUnsavedChanges = true
            }
          }),

        deleteAward: (id) =>
          set((state) => {
            state.awards = state.awards.filter((award) => award.id !== id)
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        // Template & Theme Actions
        setTemplate: (template) =>
          set((state) => {
            state.template = template
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        updateTheme: (theme) =>
          set((state) => {
            state.theme = { ...state.theme, ...theme }
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        // Sections Actions
        updateSectionConfig: (id, updates) =>
          set((state) => {
            const index = state.sections.findIndex((sec) => sec.id === id)
            if (index !== -1) {
              state.sections[index] = { ...state.sections[index], ...updates }
              state.updatedAt = new Date().toISOString()
              state.hasUnsavedChanges = true
            }
          }),

        toggleSection: (id) =>
          set((state) => {
            const section = state.sections.find((sec) => sec.id === id)
            if (section) {
              section.enabled = !section.enabled
              state.updatedAt = new Date().toISOString()
              state.hasUnsavedChanges = true
            }
          }),

        reorderSections: (startIndex, endIndex) =>
          set((state) => {
            const [removed] = state.sections.splice(startIndex, 1)
            state.sections.splice(endIndex, 0, removed)
            // Update order property
            state.sections.forEach((section, index) => {
              section.order = index
            })
            state.updatedAt = new Date().toISOString()
            state.hasUnsavedChanges = true
          }),

        // App State Actions
        setCurrentView: (view) =>
          set((state) => {
            state.currentView = view
          }),

        setZoomLevel: (level) =>
          set((state) => {
            state.zoomLevel = Math.max(50, Math.min(200, level))
          }),

        setActiveSection: (section) =>
          set((state) => {
            state.activeSection = section
          }),

        markSaved: () =>
          set((state) => {
            state.isSaving = false
            state.hasUnsavedChanges = false
            state.lastSaved = new Date().toISOString()
          }),

        markUnsaved: () =>
          set((state) => {
            state.hasUnsavedChanges = true
          }),

              resetResume: () => set({ ...initialState, id: nanoid(), createdAt: new Date().toISOString() }),

        loadSampleData: () =>
          set((state) => {
            // Sample data will be implemented in Phase 3
            state.personalInfo = {
              fullName: 'Rajesh Kumar',
              email: 'rajesh.kumar@example.com',
              phone: '+91 9876543210',
              location: 'Bangalore, Karnataka',
              linkedin: 'https://linkedin.com/in/rajeshkumar',
              github: 'https://github.com/rajeshkumar',
              portfolio: 'https://rajeshkumar.dev',
              website: '',
              summary:
                'Experienced software developer with 5+ years building scalable web applications and enterprise solutions.',
            }
            state.hasUnsavedChanges = true
            state.updatedAt = new Date().toISOString()
          }),
      })),
      {
        name: 'resume-storage',
        partialize: (state) => ({
          id: state.id,
          personalInfo: state.personalInfo,
          experience: state.experience,
          education: state.education,
          skills: state.skills,
          projects: state.projects,
          certifications: state.certifications,
          awards: state.awards,
          template: state.template,
          theme: state.theme,
          sections: state.sections,
          createdAt: state.createdAt,
          updatedAt: state.updatedAt,
        }),
      }
    )
  )
)
