'use client'

// Preview Controls Component
// Zoom controls and view mode selection for resume preview

import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { ZoomIn, ZoomOut, Maximize2, Monitor, Smartphone } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PreviewControlsProps {
  zoom: number
  onZoomChange: (zoom: number) => void
  viewMode: 'desktop' | 'mobile'
  onViewModeChange: (mode: 'desktop' | 'mobile') => void
  onFullScreen?: () => void
}

const ZOOM_LEVELS = [40, 50, 60, 75, 85, 100, 125, 150]

export function PreviewControls({
  zoom,
  onZoomChange,
  viewMode,
  onViewModeChange,
  onFullScreen,
}: PreviewControlsProps) {
  const handleZoomIn = () => {
    const currentIndex = ZOOM_LEVELS.indexOf(zoom)
    if (currentIndex < ZOOM_LEVELS.length - 1) {
      onZoomChange(ZOOM_LEVELS[currentIndex + 1])
    }
  }

  const handleZoomOut = () => {
    const currentIndex = ZOOM_LEVELS.indexOf(zoom)
    if (currentIndex > 0) {
      onZoomChange(ZOOM_LEVELS[currentIndex - 1])
    }
  }

  const handleReset = () => {
    onZoomChange(100)
  }

  const handleFitToView = () => {
    onZoomChange(60) // Set to 60% for better fit-to-view
  }

  return (
    <div className="flex items-center justify-between gap-4 flex-wrap">
      {/* Zoom Controls */}
      <div className="flex items-center gap-2">
        <Label className="text-sm font-semibold text-purple-700">Zoom</Label>
        <Button
          variant="outline"
          size="sm"
          onClick={handleZoomOut}
          disabled={zoom <= ZOOM_LEVELS[0]}
          aria-label="Zoom out"
          className="border-2 border-purple-300 hover:bg-purple-50 disabled:opacity-50"
        >
          <ZoomOut className="h-4 w-4 text-purple-600" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="min-w-[4rem] border-2 border-purple-300 font-semibold text-purple-700 hover:bg-purple-50"
          onClick={handleReset}
          aria-label={`Current zoom: ${zoom}%`}
        >
          {zoom}%
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleZoomIn}
          disabled={zoom >= ZOOM_LEVELS[ZOOM_LEVELS.length - 1]}
          aria-label="Zoom in"
          className="border-2 border-purple-300 hover:bg-purple-50 disabled:opacity-50"
        >
          <ZoomIn className="h-4 w-4 text-purple-600" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleFitToView}
          className="border-2 border-purple-300 hover:bg-purple-50 text-purple-700 font-medium"
        >
          <Maximize2 className="h-4 w-4 mr-1" />
          Fit to View
        </Button>
      </div>

      <Separator orientation="vertical" className="h-8 bg-purple-200" />

      {/* View Mode Toggle */}
      <div className="flex items-center gap-2">
        <Label className="text-sm font-semibold text-purple-700">View Mode</Label>
        <Button
          variant={viewMode === 'desktop' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onViewModeChange('desktop')}
          aria-label="Desktop view"
          className={cn(
            viewMode === 'desktop'
              ? 'bg-purple-600 hover:bg-purple-700 text-white'
              : 'border-2 border-purple-300 hover:bg-purple-50 text-purple-700'
          )}
        >
          <Monitor className="h-4 w-4 mr-1" />
          Desktop
        </Button>
        <Button
          variant={viewMode === 'mobile' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onViewModeChange('mobile')}
          aria-label="Mobile view"
          className={cn(
            viewMode === 'mobile'
              ? 'bg-purple-600 hover:bg-purple-700 text-white'
              : 'border-2 border-purple-300 hover:bg-purple-50 text-purple-700'
          )}
        >
          <Smartphone className="h-4 w-4 mr-1" />
          Mobile
        </Button>
      </div>

      {onFullScreen && (
        <>
          <Separator orientation="vertical" className="h-6" />
          <Button
            variant="outline"
            size="sm"
            onClick={onFullScreen}
            aria-label="Full screen"
          >
            <Maximize2 className="h-4 w-4" />
            <span className="ml-1 hidden sm:inline">Full Screen</span>
          </Button>
        </>
      )}
    </div>
  )
}
