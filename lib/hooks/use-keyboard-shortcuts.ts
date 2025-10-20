// Keyboard Shortcuts Hook
// Global keyboard shortcuts for Resume Builder

import { useHotkeys } from 'react-hotkeys-hook'
import { useCallback } from 'react'

interface KeyboardShortcutsConfig {
  onSave?: () => void
  onExport?: () => void
  onPreview?: () => void
  onUndo?: () => void
  onRedo?: () => void
  onHelp?: () => void
}

export function useKeyboardShortcuts({
  onSave,
  onExport,
  onPreview,
  onUndo,
  onRedo,
  onHelp,
}: KeyboardShortcutsConfig = {}) {
  // Ctrl+S - Save (prevent default browser save)
  useHotkeys(
    'ctrl+s, meta+s',
    (e) => {
      e.preventDefault()
      onSave?.()
    },
    { enableOnFormTags: true },
    [onSave]
  )

  // Ctrl+P - Export PDF (prevent default browser print)
  useHotkeys(
    'ctrl+p, meta+p',
    (e) => {
      e.preventDefault()
      onExport?.()
    },
    { enableOnFormTags: true },
    [onExport]
  )

  // Ctrl+E - Toggle Preview
  useHotkeys(
    'ctrl+e, meta+e',
    (e) => {
      e.preventDefault()
      onPreview?.()
    },
    { enableOnFormTags: true },
    [onPreview]
  )

  // Ctrl+Z - Undo
  useHotkeys(
    'ctrl+z, meta+z',
    (e) => {
      e.preventDefault()
      onUndo?.()
    },
    { enableOnFormTags: false }, // Don't override form undo
    [onUndo]
  )

  // Ctrl+Shift+Z or Ctrl+Y - Redo
  useHotkeys(
    'ctrl+shift+z, meta+shift+z, ctrl+y, meta+y',
    (e) => {
      e.preventDefault()
      onRedo?.()
    },
    { enableOnFormTags: false },
    [onRedo]
  )

  // Ctrl+/ or Ctrl+? - Help
  useHotkeys(
    'ctrl+/, meta+/, ctrl+shift+/, meta+shift+/',
    (e) => {
      e.preventDefault()
      onHelp?.()
    },
    { enableOnFormTags: true },
    [onHelp]
  )
}

// Export keyboard shortcut information
export const KEYBOARD_SHORTCUTS = [
  {
    category: 'File Operations',
    shortcuts: [
      { keys: ['Ctrl', 'S'], mac: ['⌘', 'S'], description: 'Save resume' },
      { keys: ['Ctrl', 'P'], mac: ['⌘', 'P'], description: 'Export PDF' },
    ],
  },
  {
    category: 'View',
    shortcuts: [
      { keys: ['Ctrl', 'E'], mac: ['⌘', 'E'], description: 'Toggle preview' },
    ],
  },
  {
    category: 'Edit',
    shortcuts: [
      { keys: ['Ctrl', 'Z'], mac: ['⌘', 'Z'], description: 'Undo' },
      { keys: ['Ctrl', 'Shift', 'Z'], mac: ['⌘', 'Shift', 'Z'], description: 'Redo' },
      { keys: ['Ctrl', 'Y'], mac: ['⌘', 'Y'], description: 'Redo (alternative)' },
    ],
  },
  {
    category: 'Help',
    shortcuts: [
      { keys: ['Ctrl', '/'], mac: ['⌘', '/'], description: 'Show keyboard shortcuts' },
    ],
  },
] as const
