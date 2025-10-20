// Resume Builder - Onboarding Dialog Component
// Multi-step wizard for first-time users

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useResumeStore } from '@/lib/store/resume-store'
import { Dialog } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { THEME_PRESETS } from '@/lib/constants/theme-presets'
import { cn } from '@/lib/utils'
import { ChevronRight, ChevronLeft, Check, Sparkles, Palette, FileText, Rocket } from 'lucide-react'

interface OnboardingDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * Onboarding dialog with multi-step wizard
 * Guides first-time users through the resume builder
 */
export function OnboardingDialog({ open, onOpenChange }: OnboardingDialogProps) {
  const [step, setStep] = useState(0)
  const { updateTheme, updatePersonalInfo } = useResumeStore()

  const totalSteps = 4
  const progress = ((step + 1) / totalSteps) * 100

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1)
    } else {
      // Save that user has seen onboarding when completing all steps
      if (typeof window !== 'undefined') {
        localStorage.setItem('hasSeenOnboarding', 'true')
      }
      onOpenChange(false)
    }
  }

  const handlePrevious = () => {
    if (step > 0) {
      setStep(step - 1)
    }
  }

  const handleSkip = () => {
    // Save that user has seen onboarding
    if (typeof window !== 'undefined') {
      localStorage.setItem('hasSeenOnboarding', 'true')
    }
    onOpenChange(false)
  }

  const handleSelectTheme = (themeKey: string) => {
    const preset = THEME_PRESETS[themeKey as keyof typeof THEME_PRESETS]
    if (preset) {
      updateTheme(preset.config)
    }
  }

  const handleLoadSampleData = () => {
    // Load sample resume data
    updatePersonalInfo({
      fullName: 'Rajesh Kumar',
      email: 'rajesh.kumar@example.com',
      phone: '+91 9876543210',
      location: 'Bangalore, Karnataka',
      linkedin: 'linkedin.com/in/rajeshkumar',
      website: 'rajeshkumar.dev',
      summary: 'Experienced software developer with 5+ years of expertise in full-stack development and enterprise solutions.',
    })
    handleNext()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <>
            {/* Animated Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/50"
              onClick={() => onOpenChange(false)}
            />

            {/* Animated Dialog Container */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto"
              >
          {/* Header */}
          <div className="p-6 border-b-2 border-purple-100 bg-gradient-to-r from-purple-50 to-pink-50">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Welcome to Resume Builder
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSkip}
                className="hover:bg-purple-100 text-purple-700"
              >
                Skip Tutorial
              </Button>
            </div>
            <Progress value={progress} className="h-2 bg-purple-200">
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all"
                style={{ width: `${progress}%` }}
              />
            </Progress>
            <p className="text-sm text-gray-600 mt-2 font-medium">
              Step {step + 1} of {totalSteps}
            </p>
          </div>

          {/* Content */}
          <div className="p-6">
            <AnimatePresence mode="wait">
              {/* Step 0: Welcome */}
              {step === 0 && (
                <motion.div
                  key="step-0"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 text-center"
                >
                <div className="flex justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center shadow-lg">
                    <Sparkles className="w-10 h-10 text-purple-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Create Your Perfect Resume</h3>
                  <p className="text-gray-600">
                    Build a professional, ATS-friendly resume in minutes with our modern builder.
                    Let's get you started!
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-8 text-left">
                  <div className="p-4 border-2 border-purple-200 rounded-lg bg-purple-50 hover:shadow-md transition-shadow">
                    <FileText className="w-6 h-6 text-purple-600 mb-2" />
                    <h4 className="font-semibold text-sm mb-1 text-gray-900">Smart Templates</h4>
                    <p className="text-xs text-gray-600">
                      ATS-optimized layouts
                    </p>
                  </div>
                  <div className="p-4 border-2 border-pink-200 rounded-lg bg-pink-50 hover:shadow-md transition-shadow">
                    <Palette className="w-6 h-6 text-pink-600 mb-2" />
                    <h4 className="font-semibold text-sm mb-1 text-gray-900">Custom Themes</h4>
                    <p className="text-xs text-gray-600">
                      2025 color palettes
                    </p>
                  </div>
                  <div className="p-4 border-2 border-purple-200 rounded-lg bg-purple-50 hover:shadow-md transition-shadow">
                    <Rocket className="w-6 h-6 text-purple-600 mb-2" />
                    <h4 className="font-semibold text-sm mb-1 text-gray-900">Live Preview</h4>
                    <p className="text-xs text-gray-600">
                      Real-time updates
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 1: Template Selection */}
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xl font-semibold mb-2">Choose Your Theme</h3>
                  <p className="text-muted-foreground">
                    Select a color scheme that matches your style. You can customize it later.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(THEME_PRESETS).map(([key, preset]) => (
                    <button
                      key={key}
                      className="p-4 border-2 rounded-lg hover:border-primary transition-colors text-left"
                      onClick={() => handleSelectTheme(key)}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className="w-8 h-8 rounded border-2 border-gray-200"
                          style={{ backgroundColor: preset.config.primaryColor }}
                        />
                        <div
                          className="w-8 h-8 rounded border-2 border-gray-200"
                          style={{ backgroundColor: preset.config.accentColor }}
                        />
                      </div>
                      <h4 className="font-semibold mb-1">{preset.name}</h4>
                      <p className="text-xs text-muted-foreground">{preset.description}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Sample Data */}
            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xl font-semibold mb-2">Start Fresh or Use Sample Data?</h3>
                  <p className="text-muted-foreground">
                    Choose how you'd like to begin creating your resume.
                  </p>
                </div>
                <div className="grid gap-4">
                  <button
                    className="p-6 border-2 rounded-lg hover:border-primary transition-colors text-left"
                    onClick={handleNext}
                  >
                    <h4 className="font-semibold mb-2">Start with a Blank Resume</h4>
                    <p className="text-sm text-muted-foreground">
                      Begin from scratch and add your own information
                    </p>
                  </button>
                  <button
                    className="p-6 border-2 rounded-lg hover:border-primary transition-colors text-left"
                    onClick={handleLoadSampleData}
                  >
                    <h4 className="font-semibold mb-2">Load Sample Data</h4>
                    <p className="text-sm text-muted-foreground">
                      Explore the builder with example content you can replace
                    </p>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Interface Tour */}
            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xl font-semibold mb-2">Quick Interface Tour</h3>
                  <p className="text-muted-foreground">
                    Here's what you need to know to get started.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-4 p-4 border rounded-lg">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="font-semibold text-primary">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Content & Design Tabs</h4>
                      <p className="text-sm text-muted-foreground">
                        Switch between editing your resume content and customizing the design
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 border rounded-lg">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="font-semibold text-primary">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Live Preview</h4>
                      <p className="text-sm text-muted-foreground">
                        See your changes in real-time in the preview pane on the right
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 border rounded-lg">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="font-semibold text-primary">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Auto-Save</h4>
                      <p className="text-sm text-muted-foreground">
                        Your work is automatically saved to your browser. Look for the save status in the header.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 border rounded-lg">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="font-semibold text-primary">4</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Keyboard Shortcuts</h4>
                      <p className="text-sm text-muted-foreground">
                        Press <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Ctrl+/</kbd> to view all keyboard shortcuts
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="p-6 border-t-2 border-purple-100 bg-gray-50 flex justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={step === 0}
              className="border-2 border-gray-300 hover:bg-gray-100 disabled:opacity-50"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            <Button
              onClick={handleNext}
              className="bg-purple-600 hover:bg-purple-700 text-white shadow-md"
            >
              {step === totalSteps - 1 ? (
                <>
                  Get Started
                  <Check className="w-4 h-4 ml-2" />
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </Dialog>
  )
}
