'use client'

// Keyboard Shortcuts Dialog
// Display available keyboard shortcuts

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { KEYBOARD_SHORTCUTS } from '@/lib/hooks/use-keyboard-shortcuts'
import { Keyboard } from 'lucide-react'

interface KeyboardShortcutsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function KeyboardShortcutsDialog({ open, onOpenChange }: KeyboardShortcutsDialogProps) {
  const isMac = typeof window !== 'undefined' && navigator.platform.toUpperCase().indexOf('MAC') >= 0

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-white">
        <DialogHeader className="border-b-2 border-purple-100 pb-4">
          <DialogTitle className="flex items-center gap-2 text-2xl font-bold text-gray-900">
            <div className="p-2 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg">
              <Keyboard className="h-6 w-6 text-purple-600" />
            </div>
            Keyboard Shortcuts
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Use these keyboard shortcuts to navigate and control the Resume Builder efficiently
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          {KEYBOARD_SHORTCUTS.map((category) => (
            <div key={category.category}>
              <h3 className="font-bold text-sm text-purple-700 mb-3 uppercase tracking-wide">
                {category.category}
              </h3>
              <div className="space-y-2">
                {category.shortcuts.map((shortcut, idx) => {
                  const keys = isMac && shortcut.mac ? shortcut.mac : shortcut.keys

                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-3 px-4 rounded-lg hover:bg-purple-50 transition-colors border border-transparent hover:border-purple-200"
                    >
                      <span className="text-sm font-medium text-gray-700">{shortcut.description}</span>
                      <div className="flex items-center gap-1">
                        {keys.map((key, keyIdx) => (
                          <Badge
                            key={keyIdx}
                            className="font-mono text-xs px-3 py-1.5 bg-gradient-to-br from-purple-600 to-pink-600 text-white border-0"
                          >
                            {key}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-2 border-purple-200">
          <p className="text-sm text-gray-700">
            <strong className="text-purple-700">💡 Tip:</strong> Press{' '}
            <Badge className="font-mono text-xs mx-1 bg-purple-600 text-white">
              {isMac ? '⌘' : 'Ctrl'}
            </Badge>
            +
            <Badge className="font-mono text-xs mx-1 bg-purple-600 text-white">
              /
            </Badge>{' '}
            to show this dialog anytime
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
