'use client'

// Resume Editor Component
// Main editor layout with all resume sections

import { useState } from 'react'
import { PersonalInfoForm } from './PersonalInfoForm'
import { ExperienceEditor } from './ExperienceEditor'
import { EducationEditor } from './EducationEditor'
import { SkillsEditor } from './SkillsEditor'
import { ThemeSelector } from '@/components/shared/ThemeSelector'
import { ColorPicker } from '@/components/shared/ColorPicker'
import { FontSelector } from '@/components/shared/FontSelector'
import { SpacingControls } from '@/components/shared/SpacingControls'
import { Separator } from '@/components/ui/separator'
import { Tabs } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'

export function ResumeEditor() {
  const [activeTab, setActiveTab] = useState<'content' | 'design'>('content')

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-100">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Resume Builder
        </h1>
        <p className="text-gray-600 mt-2">
          Create your professional resume with real-time preview
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b-2 border-gray-200">
        <button
          className={`px-6 py-3 font-semibold transition-all rounded-t-lg ${
            activeTab === 'content'
              ? 'bg-purple-600 text-white shadow-md -mb-0.5'
              : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
          }`}
          onClick={() => setActiveTab('content')}
        >
          Content
        </button>
        <button
          className={`px-6 py-3 font-semibold transition-all rounded-t-lg ${
            activeTab === 'design'
              ? 'bg-purple-600 text-white shadow-md -mb-0.5'
              : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
          }`}
          onClick={() => setActiveTab('design')}
        >
          Design & Theme
        </button>
      </div>

      {/* Content Tab */}
      {activeTab === 'content' && (
        <div className="space-y-8">
          {/* Personal Information */}
          <PersonalInfoForm />

          {/* Work Experience */}
          <ExperienceEditor />

          {/* Education */}
          <EducationEditor />

          {/* Skills */}
          <SkillsEditor />
        </div>
      )}

      {/* Design Tab */}
      {activeTab === 'design' && (
        <Card className="p-8 shadow-lg border-2 border-gray-200 hover:border-purple-200 transition-colors bg-white overflow-visible">
          <div className="space-y-8">
            {/* Theme Presets */}
            <div>
              <ThemeSelector />
            </div>

            <Separator className="bg-purple-100" />

            {/* Colors - Side by Side */}
            <div className="grid md:grid-cols-2 gap-6">
              <ColorPicker
                type="primary"
                label="Primary Color"
                description="Used for your name and main headings"
              />
              <ColorPicker
                type="accent"
                label="Accent Color"
                description="Used for section titles"
              />
            </div>

            <Separator className="bg-purple-100" />

            {/* Typography */}
            <div>
              <FontSelector />
            </div>

            <Separator className="bg-purple-100" />

            {/* Spacing */}
            <div>
              <SpacingControls />
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
