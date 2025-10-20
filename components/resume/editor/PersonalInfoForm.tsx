'use client'

// Personal Information Form Component
// Editable form for contact details and professional summary

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useResumeStore } from '@/lib/store/resume-store'
import { personalInfoSchema } from '@/lib/validations/resume-schema'
import type { PersonalInfoFormData } from '@/lib/validations/resume-schema'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react'

export function PersonalInfoForm() {
  const personalInfo = useResumeStore((state) => state.personalInfo)
  const updatePersonalInfo = useResumeStore((state) => state.updatePersonalInfo)

  const {
    register,
    formState: { errors },
    watch,
  } = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: personalInfo,
    mode: 'onChange',
  })

  // Watch all fields and update store on change
  const formValues = watch()

  // Auto-save on change (debounced by auto-save hook in parent)
  const handleChange = (field: keyof PersonalInfoFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    updatePersonalInfo({ [field]: e.target.value })
  }

  return (
    <Card className="p-8 shadow-lg border-2 border-gray-200 hover:border-purple-200 transition-colors bg-white">
      <div className="space-y-6">
        <div className="pb-4 border-b-2 border-purple-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Personal Information</h2>
          <p className="text-sm text-gray-600">
            Enter your contact details and professional summary
          </p>
        </div>

        {/* Full Name */}
        <div className="space-y-3">
          <Label htmlFor="fullName" className="required text-sm font-semibold text-gray-700">
            Full Name
          </Label>
          <Input
            id="fullName"
            placeholder="Rajesh Kumar"
            className="h-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
            {...register('fullName')}
            onChange={handleChange('fullName')}
            aria-invalid={!!errors.fullName}
          />
          {errors.fullName && (
            <p className="text-sm text-red-600 font-medium">{errors.fullName.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-3">
          <Label htmlFor="email" className="required text-sm font-semibold text-gray-700">
            Email Address
          </Label>
          <div className="relative">
            <Mail className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
            <Input
              id="email"
              type="email"
              placeholder="rajesh.kumar@example.com"
              className="h-12 pl-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
              {...register('email')}
              onChange={handleChange('email')}
              aria-invalid={!!errors.email}
            />
          </div>
          {errors.email && <p className="text-sm text-red-600 font-medium">{errors.email.message}</p>}
        </div>

        {/* Phone */}
        <div className="space-y-3">
          <Label htmlFor="phone" className="text-sm font-semibold text-gray-700">Phone Number</Label>
          <div className="relative">
            <Phone className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
            <Input
              id="phone"
              type="tel"
              placeholder="+91 9876543210"
              className="h-12 pl-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
              {...register('phone')}
              onChange={handleChange('phone')}
            />
          </div>
          {errors.phone && <p className="text-sm text-red-600 font-medium">{errors.phone.message}</p>}
        </div>

        {/* Location */}
        <div className="space-y-3">
          <Label htmlFor="location" className="text-sm font-semibold text-gray-700">Location</Label>
          <div className="relative">
            <MapPin className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
            <Input
              id="location"
              placeholder="Bangalore, Karnataka"
              className="h-12 pl-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
              {...register('location')}
              onChange={handleChange('location')}
            />
          </div>
          {errors.location && <p className="text-sm text-red-600 font-medium">{errors.location.message}</p>}
        </div>

        <div className="border-t-2 border-purple-100 pt-6 mt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Online Profiles</h3>

          {/* LinkedIn */}
          <div className="space-y-2 mb-4">
            <Label htmlFor="linkedin">LinkedIn</Label>
            <div className="relative">
              <Linkedin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="linkedin"
                type="url"
                placeholder="https://linkedin.com/in/rajeshkumar"
                className="pl-10"
                {...register('linkedin')}
                onChange={handleChange('linkedin')}
              />
            </div>
            {errors.linkedin && (
              <p className="text-sm text-destructive">{errors.linkedin.message}</p>
            )}
          </div>

          {/* GitHub */}
          <div className="space-y-2 mb-4">
            <Label htmlFor="github">GitHub</Label>
            <div className="relative">
              <Github className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="github"
                type="url"
                placeholder="https://github.com/rajeshkumar"
                className="pl-10"
                {...register('github')}
                onChange={handleChange('github')}
              />
            </div>
            {errors.github && <p className="text-sm text-destructive">{errors.github.message}</p>}
          </div>

          {/* Portfolio */}
          <div className="space-y-2 mb-4">
            <Label htmlFor="portfolio">Portfolio</Label>
            <div className="relative">
              <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="portfolio"
                type="url"
                placeholder="https://rajeshkumar.dev"
                className="pl-10"
                {...register('portfolio')}
                onChange={handleChange('portfolio')}
              />
            </div>
            {errors.portfolio && (
              <p className="text-sm text-destructive">{errors.portfolio.message}</p>
            )}
          </div>

          {/* Website */}
          <div className="space-y-2">
            <Label htmlFor="website">Website</Label>
            <div className="relative">
              <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="website"
                type="url"
                placeholder="https://example.com"
                className="pl-10"
                {...register('website')}
                onChange={handleChange('website')}
              />
            </div>
            {errors.website && <p className="text-sm text-destructive">{errors.website.message}</p>}
          </div>
        </div>

        {/* Professional Summary */}
        <div className="border-t pt-6">
          <div className="space-y-2">
            <Label htmlFor="summary">Professional Summary</Label>
            <Textarea
              id="summary"
              placeholder="Brief overview of your professional background and key qualifications..."
              rows={4}
              maxLength={500}
              {...register('summary')}
              onChange={handleChange('summary')}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Optional - Concise overview of your background</span>
              <span>{formValues.summary?.length || 0}/500</span>
            </div>
            {errors.summary && <p className="text-sm text-destructive">{errors.summary.message}</p>}
          </div>
        </div>
      </div>
    </Card>
  )
}
