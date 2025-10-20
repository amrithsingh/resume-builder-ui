// Resume Builder - Sidebar Component
// Section navigation and control panel

'use client'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import {
  User,
  Briefcase,
  GraduationCap,
  Award,
  Palette,
  Download,
  Save,
  RotateCcw,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

interface SidebarProps {
  activeSection?: string
  onSectionChange?: (section: string) => void
  className?: string
}

const sections = [
  { id: 'personal', label: 'Personal Info', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Award },
  { id: 'design', label: 'Design & Theme', icon: Palette },
]

/**
 * Sidebar component for resume builder
 * Features: Section navigation, quick actions, collapsible layout
 */
export function Sidebar({
  activeSection = 'personal',
  onSectionChange,
  className = ''
}: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const handleSectionClick = (sectionId: string) => {
    if (onSectionChange) {
      onSectionChange(sectionId)
    }
  }

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? '4rem' : '16rem' }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`border-r bg-card h-full flex flex-col ${className}`}
    >
      {/* Header */}
      <div className="p-4 border-b flex items-center justify-between">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.h2
              key="title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="font-semibold text-sm"
            >
              Resume Sections
            </motion.h2>
          )}
        </AnimatePresence>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </Button>
      </div>

      {/* Section Navigation */}
      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {sections.map((section) => {
          const Icon = section.icon
          const isActive = activeSection === section.id

          return (
            <Button
              key={section.id}
              variant={isActive ? 'secondary' : 'ghost'}
              className={`w-full ${isCollapsed ? 'justify-center px-2' : 'justify-start'} ${
                isActive ? 'bg-primary/10 text-primary font-medium' : ''
              }`}
              onClick={() => handleSectionClick(section.id)}
              title={isCollapsed ? section.label : undefined}
            >
              <Icon className={`w-4 h-4 ${isCollapsed ? '' : 'mr-3'}`} />
              <AnimatePresence mode="wait">
                {!isCollapsed && (
                  <motion.span
                    key="label"
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {section.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          )
        })}
      </nav>

      <Separator />

      {/* Quick Actions */}
      <div className="p-2 space-y-2">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              key="actions-label"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="px-2 py-1"
            >
              <p className="text-xs font-semibold text-muted-foreground">Quick Actions</p>
            </motion.div>
          )}
        </AnimatePresence>

        <Button
          variant="ghost"
          size="sm"
          className={`w-full ${isCollapsed ? 'justify-center px-2' : 'justify-start'}`}
          title={isCollapsed ? 'Save' : undefined}
        >
          <Save className={`w-4 h-4 ${isCollapsed ? '' : 'mr-2'}`} />
          <AnimatePresence mode="wait">
            {!isCollapsed && (
              <motion.span
                key="save"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
              >
                Save
              </motion.span>
            )}
          </AnimatePresence>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className={`w-full ${isCollapsed ? 'justify-center px-2' : 'justify-start'}`}
          title={isCollapsed ? 'Export PDF' : undefined}
        >
          <Download className={`w-4 h-4 ${isCollapsed ? '' : 'mr-2'}`} />
          <AnimatePresence mode="wait">
            {!isCollapsed && (
              <motion.span
                key="export"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
              >
                Export PDF
              </motion.span>
            )}
          </AnimatePresence>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className={`w-full ${isCollapsed ? 'justify-center px-2' : 'justify-start'}`}
          title={isCollapsed ? 'Reset' : undefined}
        >
          <RotateCcw className={`w-4 h-4 ${isCollapsed ? '' : 'mr-2'}`} />
          <AnimatePresence mode="wait">
            {!isCollapsed && (
              <motion.span
                key="reset"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
              >
                Reset
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </div>

      {/* Status Badge */}
      <div className="p-4 border-t">
        <AnimatePresence mode="wait">
          {!isCollapsed ? (
            <motion.div
              key="status-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Badge variant="outline" className="w-full justify-center">
                Auto-saved
              </Badge>
            </motion.div>
          ) : (
            <motion.div
              key="status-collapsed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex justify-center"
            >
              <div className="w-2 h-2 bg-green-500 rounded-full" title="Auto-saved" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  )
}
