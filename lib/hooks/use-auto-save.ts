// Resume Builder - Auto-Save Hook
// Automatic saving with debouncing and visual feedback

import { useEffect, useRef } from 'react'
import { useResumeStore } from '@/lib/store/resume-store'

/**
 * Auto-save configuration
 */
const AUTO_SAVE_DELAY = 2000 // 2 seconds debounce
const SAVE_DURATION = 300 // Save indicator duration

/**
 * Auto-save hook with debouncing
 * Automatically saves resume data to localStorage with visual feedback
 */
export function useAutoSave() {
  const hasUnsavedChanges = useResumeStore((state) => state.hasUnsavedChanges)
  const markSaved = useResumeStore((state) => state.markSaved)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Only save if there are unsaved changes
    if (hasUnsavedChanges) {
      timeoutRef.current = setTimeout(() => {
        // Data is automatically persisted by Zustand persist middleware
        // We just need to update the UI state
        markSaved()
      }, AUTO_SAVE_DELAY)
    }

    // Cleanup on unmount
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [hasUnsavedChanges, markSaved])
}

/**
 * Save status display hook
 * Returns current save status for UI display
 */
export function useSaveStatus() {
  const isSaving = useResumeStore((state) => state.isSaving)
  const hasUnsavedChanges = useResumeStore((state) => state.hasUnsavedChanges)
  const lastSaved = useResumeStore((state) => state.lastSaved)

  const getStatus = (): 'saved' | 'saving' | 'unsaved' | 'idle' => {
    if (isSaving) return 'saving'
    if (hasUnsavedChanges) return 'unsaved'
    if (lastSaved) return 'saved'
    return 'idle'
  }

  const getStatusText = (): string => {
    const status = getStatus()
    switch (status) {
      case 'saving':
        return 'Saving...'
      case 'saved':
        return 'All changes saved'
      case 'unsaved':
        return 'Unsaved changes'
      case 'idle':
        return ''
    }
  }

  const getStatusIcon = (): string => {
    const status = getStatus()
    switch (status) {
      case 'saving':
        return '⏳'
      case 'saved':
        return '✓'
      case 'unsaved':
        return '•'
      case 'idle':
        return ''
    }
  }

  return {
    status: getStatus(),
    statusText: getStatusText(),
    statusIcon: getStatusIcon(),
    lastSaved,
  }
}
