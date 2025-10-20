// Resume Builder - Footer Component
// Application footer with save status and help

'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { HelpCircle, Check, Clock, AlertCircle, Keyboard } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

interface FooterProps {
  className?: string
}

type SaveStatus = 'saved' | 'saving' | 'error'

/**
 * Application footer with status and help
 * Features: Auto-save indicator, help dialog, keyboard shortcuts
 */
export function Footer({ className = '' }: FooterProps) {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved')
  const [lastSaved, setLastSaved] = useState<Date>(new Date())
  const [showHelp, setShowHelp] = useState(false)
  const [showShortcuts, setShowShortcuts] = useState(false)

  // Simulate auto-save status
  useEffect(() => {
    const interval = setInterval(() => {
      setLastSaved(new Date())
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [])

  const getStatusIcon = () => {
    switch (saveStatus) {
      case 'saved':
        return <Check className="w-3 h-3" />
      case 'saving':
        return <Clock className="w-3 h-3 animate-spin" />
      case 'error':
        return <AlertCircle className="w-3 h-3" />
    }
  }

  const getStatusText = () => {
    switch (saveStatus) {
      case 'saved':
        return `Last saved ${formatLastSaved(lastSaved)}`
      case 'saving':
        return 'Saving...'
      case 'error':
        return 'Error saving'
    }
  }

  const formatLastSaved = (date: Date) => {
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (diffInSeconds < 60) return 'just now'
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
    return `${Math.floor(diffInSeconds / 3600)}h ago`
  }

  const keyboardShortcuts = [
    { keys: ['Ctrl', 'S'], description: 'Save resume' },
    { keys: ['Ctrl', 'P'], description: 'Export to PDF' },
    { keys: ['Ctrl', 'Z'], description: 'Undo' },
    { keys: ['Ctrl', 'Y'], description: 'Redo' },
    { keys: ['Ctrl', '/'], description: 'Show keyboard shortcuts' },
    { keys: ['Ctrl', 'K'], description: 'Quick search' },
    { keys: ['Esc'], description: 'Close dialog' },
  ]

  return (
    <>
      <footer className={`border-t bg-card ${className}`}>
        <div className="container mx-auto px-4 h-12 flex items-center justify-between">
          {/* Save Status */}
          <div className="flex items-center gap-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={saveStatus}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2"
              >
                <Badge
                  variant={saveStatus === 'error' ? 'destructive' : 'outline'}
                  className="text-xs"
                >
                  {getStatusIcon()}
                  <span className="ml-1">{getStatusText()}</span>
                </Badge>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Help & Actions */}
          <div className="flex items-center gap-2">
            {/* Keyboard Shortcuts */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowShortcuts(true)}
              className="text-xs hidden sm:flex items-center gap-1"
            >
              <Keyboard className="w-3 h-3" />
              <span>Shortcuts</span>
            </Button>

            {/* Help Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowHelp(true)}
              className="text-xs flex items-center gap-1"
            >
              <HelpCircle className="w-3 h-3" />
              <span>Help</span>
            </Button>

            {/* Version */}
            <span className="text-xs text-muted-foreground hidden md:block">
              v1.0.0
            </span>
          </div>
        </div>
      </footer>

      {/* Help Dialog */}
      <Dialog open={showHelp} onOpenChange={setShowHelp}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Help & Support</DialogTitle>
            <DialogDescription>
              Get help with using the Resume Builder
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <h3 className="font-semibold mb-2">Getting Started</h3>
              <p className="text-sm text-muted-foreground">
                Start by filling in your personal information, then add your work experience,
                education, and skills. Use the Design tab to customize the appearance of your resume.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Auto-Save</h3>
              <p className="text-sm text-muted-foreground">
                Your resume is automatically saved to your browser's local storage. Changes are
                saved every few seconds, so you won't lose your work.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Export to PDF</h3>
              <p className="text-sm text-muted-foreground">
                Click the "Export PDF" button in the header to download your resume as a PDF file.
                The PDF will match the preview you see on the right.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Need More Help?</h3>
              <p className="text-sm text-muted-foreground">
                Press <kbd className="px-2 py-1 bg-muted rounded text-xs">Ctrl+/</kbd> to view
                keyboard shortcuts, or visit our documentation for detailed guides.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Keyboard Shortcuts Dialog */}
      <Dialog open={showShortcuts} onOpenChange={setShowShortcuts}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Keyboard Shortcuts</DialogTitle>
            <DialogDescription>
              Use these shortcuts to work faster
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 py-4">
            {keyboardShortcuts.map((shortcut, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2 border-b last:border-0"
              >
                <span className="text-sm text-muted-foreground">{shortcut.description}</span>
                <div className="flex items-center gap-1">
                  {shortcut.keys.map((key, keyIndex) => (
                    <kbd
                      key={keyIndex}
                      className="px-2 py-1 bg-muted rounded text-xs font-mono"
                    >
                      {key}
                    </kbd>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
