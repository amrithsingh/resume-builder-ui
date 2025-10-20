'use client'

// Resume Builder Page
// Main application with split-view editor and live preview

import { useState, useRef } from 'react'
import Link from 'next/link'
import { pdf } from '@react-pdf/renderer'
import { ResumeEditor } from '@/components/resume/editor/ResumeEditor'
import { ResumePreview } from '@/components/resume/preview/ResumePreview'
import { PreviewControls } from '@/components/resume/preview/PreviewControls'
import { PageBreakIndicator } from '@/components/resume/preview/PageBreakIndicator'
import { KeyboardShortcutsDialog } from '@/components/shared/KeyboardShortcutsDialog'
import { OnboardingDialog } from '@/components/shared/OnboardingDialog'
import { SkipLinks } from '@/components/shared/SkipLinks'
import { ResumePDF } from '@/lib/pdf/resume-pdf'
import { useAutoSave, useSaveStatus } from '@/lib/hooks/use-auto-save'
import { usePDFExport } from '@/lib/hooks/use-pdf-export'
import { useKeyboardShortcuts } from '@/lib/hooks/use-keyboard-shortcuts'
import { useResumeStore } from '@/lib/store/resume-store'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Download, Eye, EyeOff, PanelLeftOpen, Loader2, Keyboard } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function BuilderPage() {
  // Enable auto-save
  useAutoSave()

  const { status, statusText, statusIcon } = useSaveStatus()
  const { exportPDF, isGenerating } = usePDFExport()

  const [view, setView] = useState<'edit' | 'preview' | 'split'>('split')
  const [zoom, setZoom] = useState(60) // Set default to 60% for better fit
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop')
  const [showShortcuts, setShowShortcuts] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(() => {
    // Show onboarding only on first visit
    if (typeof window !== 'undefined') {
      const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding')
      return !hasSeenOnboarding
    }
    return false
  })
  const previewRef = useRef<HTMLDivElement>(null)

  // Get entire state to avoid infinite loop from creating new object on every render
  const resumeData = useResumeStore()

  const handleExportPDF = async () => {
    const fileName = resumeData.personalInfo.fullName
      ? `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`
      : 'Resume.pdf'

    await exportPDF(
      async () => await pdf(<ResumePDF data={resumeData} />).toBlob(),
      fileName
    )
  }

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onSave: () => {
      // Auto-save is already enabled, show feedback
      console.log('Manual save triggered (auto-save active)')
    },
    onExport: handleExportPDF,
    onPreview: () => {
      setView((current) => {
        if (current === 'edit') return 'preview'
        if (current === 'preview') return 'edit'
        return 'split'
      })
    },
    onHelp: () => setShowShortcuts(true),
  })

  const handleOnboardingClose = (open: boolean) => {
    setShowOnboarding(open)
    if (!open && typeof window !== 'undefined') {
      localStorage.setItem('hasSeenOnboarding', 'true')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Skip Links for Accessibility */}
      <SkipLinks />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="cursor-pointer">
                <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
                  Resume Builder
                </h1>
              </Link>
              {/* Save Status Indicator */}
              <Badge
                variant={status === 'saved' ? 'default' : 'secondary'}
                className={status === 'saved' ? 'bg-green-100 text-green-800 border-green-300' : ''}
              >
                <span className="mr-1">{statusIcon}</span>
                {statusText}
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              {/* View Toggle */}
              <div className="hidden md:flex items-center gap-1 border rounded-md p-1">
                <Button
                  variant={view === 'edit' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setView('edit')}
                >
                  <EyeOff className="h-4 w-4 mr-1" />
                  Edit
                </Button>
                <Button
                  variant={view === 'split' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setView('split')}
                >
                  <PanelLeftOpen className="h-4 w-4 mr-1" />
                  Split
                </Button>
                <Button
                  variant={view === 'preview' ? 'secondary' : 'ghost'}
                  size="sm"
                  onClick={() => setView('preview')}
                >
                  <Eye className="h-4 w-4 mr-1" />
                  Preview
                </Button>
              </div>

              {/* Mobile View Toggle */}
              <Button
                variant="outline"
                size="sm"
                className="md:hidden"
                onClick={() => setView(view === 'edit' ? 'preview' : 'edit')}
              >
                {view === 'edit' ? (
                  <>
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </>
                ) : (
                  <>
                    <EyeOff className="h-4 w-4 mr-2" />
                    Edit
                  </>
                )}
              </Button>

              {/* Keyboard Shortcuts Help */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowShortcuts(true)}
                title="Keyboard Shortcuts (Ctrl+/)"
              >
                <Keyboard className="h-4 w-4" />
              </Button>

              {/* PDF Export */}
              <Button
                onClick={handleExportPDF}
                disabled={isGenerating}
                className="bg-purple-600 hover:bg-purple-700 text-white shadow-md"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" className="container mx-auto px-4 py-4">
        <div
          className={cn(
            'grid gap-6',
            view === 'split' ? 'lg:grid-cols-2' : 'grid-cols-1'
          )}
        >
          {/* Editor */}
          {(view === 'edit' || view === 'split') && (
            <div
              id="editor-section"
              className={cn(view === 'split' && 'lg:max-h-[calc(100vh-12rem)] lg:overflow-y-auto lg:overflow-x-visible')}
            >
              <ResumeEditor />
            </div>
          )}

          {/* Preview */}
          {(view === 'preview' || view === 'split') && (
            <div
              id="preview-section"
              className={cn(
                view === 'split' && 'lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)]'
              )}
            >
              {/* Preview Controls */}
              <div className="mb-3 p-3 border-2 border-purple-200 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 shadow-md">
                <PreviewControls
                  zoom={zoom}
                  onZoomChange={setZoom}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                />
              </div>

              {/* Preview Container with Zoom */}
              <div
                className={cn(
                  'relative flex items-start justify-center rounded-lg border-2 border-purple-300 bg-gradient-to-br from-purple-50 via-gray-50 to-pink-50 p-4 shadow-2xl overflow-hidden',
                  viewMode === 'mobile' && 'max-w-md mx-auto'
                )}
                style={{
                  height: view === 'split' ? 'calc(100vh - 13rem)' : 'calc(100vh - 10rem)',
                }}
              >
                <div className="w-full h-full flex items-start justify-center overflow-auto scrollbar-thin scrollbar-thumb-purple-300 scrollbar-track-transparent py-4">
                  <div
                    className="flex-shrink-0"
                    style={{
                      transform: `scale(${zoom / 100})`,
                      transformOrigin: 'top center',
                    }}
                  >
                    <div
                      ref={previewRef}
                      className="relative bg-white shadow-2xl ring-2 ring-purple-200 rounded-sm transition-all duration-300 hover:shadow-purple-200/50"
                      style={{
                        width: viewMode === 'desktop' ? '8.5in' : '100%',
                        minHeight: '11in',
                      }}
                    >
                      <ResumePreview />
                      <PageBreakIndicator containerRef={previewRef} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Keyboard Shortcuts Dialog */}
      <KeyboardShortcutsDialog
        open={showShortcuts}
        onOpenChange={setShowShortcuts}
      />

      {/* Onboarding Dialog */}
      <OnboardingDialog
        open={showOnboarding}
        onOpenChange={handleOnboardingClose}
      />
    </div>
  )
}
