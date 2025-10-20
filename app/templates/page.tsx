import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
              Choose Your Template
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            All templates are ATS-friendly and fully customizable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Template previews would go here */}
          <div className="border-2 border-gray-200 rounded-lg p-6 bg-white shadow-lg hover:shadow-xl transition-all hover:border-purple-400">
            <div className="aspect-[8.5/11] bg-gray-100 rounded mb-4 flex items-center justify-center">
              <p className="text-gray-400">Modern Professional</p>
            </div>
            <h3 className="font-semibold text-lg mb-2">Modern Professional</h3>
            <p className="text-sm text-gray-600 mb-4">Clean and minimal design perfect for any industry</p>
            <Link href="/builder">
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                Use Template
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="border-2 border-gray-200 rounded-lg p-6 bg-white shadow-lg hover:shadow-xl transition-all hover:border-pink-400">
            <div className="aspect-[8.5/11] bg-gray-100 rounded mb-4 flex items-center justify-center">
              <p className="text-gray-400">Creative Bold</p>
            </div>
            <h3 className="font-semibold text-lg mb-2">Creative Bold</h3>
            <p className="text-sm text-gray-600 mb-4">Stand out with vibrant colors and modern layout</p>
            <Link href="/builder">
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                Use Template
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="border-2 border-gray-200 rounded-lg p-6 bg-white shadow-lg hover:shadow-xl transition-all hover:border-purple-400">
            <div className="aspect-[8.5/11] bg-gray-100 rounded mb-4 flex items-center justify-center">
              <p className="text-gray-400">Executive Classic</p>
            </div>
            <h3 className="font-semibold text-lg mb-2">Executive Classic</h3>
            <p className="text-sm text-gray-600 mb-4">Traditional layout for senior positions</p>
            <Link href="/builder">
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                Use Template
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link href="/">
            <Button variant="outline" size="lg" className="border-purple-300 text-purple-700 hover:bg-purple-50">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
