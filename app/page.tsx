import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, FileText, Palette, Download } from 'lucide-react'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="z-10 w-full max-w-4xl text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
              Build Your Perfect Resume
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Create professional, ATS-friendly resumes with real-time preview, customizable
            templates, and instant PDF export
          </p>
        </div>

        <div className="flex items-center justify-center gap-4">
          <Link href="/builder">
            <Button size="lg" className="gap-2 bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-500/50">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/templates">
            <Button size="lg" variant="outline" className="shadow-md border-purple-300 text-purple-700 hover:bg-purple-50">
              View Templates
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="p-6 border-2 border-gray-200 rounded-lg space-y-2 bg-white shadow-lg hover:shadow-xl transition-all hover:border-purple-400">
            <FileText className="h-8 w-8 text-purple-600 mb-4" />
            <h3 className="font-semibold text-lg text-gray-900">ATS-Friendly</h3>
            <p className="text-sm text-gray-600">
              99.7% ATS parsing success rate with optimized layouts
            </p>
          </div>

          <div className="p-6 border-2 border-gray-200 rounded-lg space-y-2 bg-white shadow-lg hover:shadow-xl transition-all hover:border-pink-400">
            <Palette className="h-8 w-8 text-pink-600 mb-4" />
            <h3 className="font-semibold text-lg text-gray-900">Modern Design</h3>
            <p className="text-sm text-gray-600">
              2025 color palettes and professional templates
            </p>
          </div>

          <div className="p-6 border-2 border-gray-200 rounded-lg space-y-2 bg-white shadow-lg hover:shadow-xl transition-all hover:border-purple-400">
            <Download className="h-8 w-8 text-purple-600 mb-4" />
            <h3 className="font-semibold text-lg text-gray-900">Instant Export</h3>
            <p className="text-sm text-gray-600">
              High-quality PDF generation with one click
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
