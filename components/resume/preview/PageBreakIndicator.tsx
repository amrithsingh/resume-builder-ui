'use client'

// Page Break Indicator Component
// Visual indicator for content overflow at 11 inches (Letter size page height)

import { useEffect, useRef, useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PageBreakIndicatorProps {
  containerRef: React.RefObject<HTMLDivElement | null>
  className?: string
}

// Letter size page height in pixels at 96 DPI (11 inches)
const PAGE_HEIGHT_INCHES = 11
const DPI = 96
const PAGE_HEIGHT_PX = PAGE_HEIGHT_INCHES * DPI // 1056px

export function PageBreakIndicator({ containerRef, className }: PageBreakIndicatorProps) {
  const [contentHeight, setContentHeight] = useState(0)
  const [hasOverflow, setHasOverflow] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const height = entry.contentRect.height
        setContentHeight(height)
        setHasOverflow(height > PAGE_HEIGHT_PX)
      }
    })

    resizeObserver.observe(containerRef.current)

    return () => {
      resizeObserver.disconnect()
    }
  }, [containerRef])

  if (!containerRef.current) return null

  return (
    <>
      {/* Page break line */}
      <div
        className={cn(
          'absolute left-0 right-0 border-t-2 border-dashed pointer-events-none transition-colors duration-300',
          hasOverflow ? 'border-orange-500' : 'border-purple-300',
          className
        )}
        style={{ top: `${PAGE_HEIGHT_PX}px` }}
        aria-hidden="true"
      >
        <div className={cn(
          "absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-semibold rounded-full transition-colors duration-300",
          hasOverflow
            ? 'bg-orange-100 text-orange-700 border border-orange-300'
            : 'bg-purple-100 text-purple-700 border border-purple-300'
        )}>
          Page 1 End (11")
        </div>
      </div>

      {/* Overflow warning */}
      {hasOverflow && (
        <div className="absolute top-2 right-2 flex items-center gap-2 bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-300 text-orange-700 px-4 py-2 rounded-lg text-sm shadow-lg animate-pulse">
          <AlertTriangle className="h-4 w-4" />
          <span className="font-semibold">
            Content exceeds 1 page ({Math.ceil((contentHeight - PAGE_HEIGHT_PX) / DPI)}" over)
          </span>
        </div>
      )}
    </>
  )
}
