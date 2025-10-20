'use client'

// Work Experience Editor Component
// Manage work experience entries with add/edit/delete functionality

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useResumeStore } from '@/lib/store/resume-store'
import { experienceSchema } from '@/lib/validations/resume-schema'
import type { Experience } from '@/types/resume'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Plus, Pencil, Trash2, GripVertical, Briefcase } from 'lucide-react'
import { cn } from '@/lib/utils'

// Custom form data type to handle optional fields
type ExperienceFormData = {
  id: string
  company: string
  position: string
  location?: string
  startDate: string
  endDate: string
  current?: boolean
  highlights?: string[]
  description?: string
}

export function ExperienceEditor() {
  const experience = useResumeStore((state) => state.experience)
  const addExperience = useResumeStore((state) => state.addExperience)
  const updateExperience = useResumeStore((state) => state.updateExperience)
  const deleteExperience = useResumeStore((state) => state.deleteExperience)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  return (
    <Card className="p-8 shadow-lg border-2 border-gray-200 hover:border-purple-200 transition-colors bg-white">
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-4 border-b-2 border-purple-100">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Briefcase className="h-6 w-6 text-purple-600" />
              Work Experience
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Add your professional work history
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={() => setEditingId(null)}
                className="bg-purple-600 hover:bg-purple-700 text-white shadow-md"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Experience
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-900">
                  {editingId ? 'Edit Experience' : 'Add Experience'}
                </DialogTitle>
              </DialogHeader>
              <ExperienceForm
                editingId={editingId}
                onSave={() => {
                  setIsDialogOpen(false)
                  setEditingId(null)
                }}
                onCancel={() => {
                  setIsDialogOpen(false)
                  setEditingId(null)
                }}
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Experience List */}
        <div className="space-y-4">
          {experience.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed rounded-lg">
              <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-2">No work experience added yet</p>
              <p className="text-sm text-muted-foreground">
                Click "Add Experience" to get started
              </p>
            </div>
          ) : (
            experience.map((exp) => (
              <ExperienceCard
                key={exp.id}
                experience={exp}
                onEdit={() => {
                  setEditingId(exp.id)
                  setIsDialogOpen(true)
                }}
                onDelete={() => deleteExperience(exp.id)}
              />
            ))
          )}
        </div>
      </div>
    </Card>
  )
}

// Experience Card Display Component
function ExperienceCard({
  experience,
  onEdit,
  onDelete,
}: {
  experience: Experience
  onEdit: () => void
  onDelete: () => void
}) {
  return (
    <div className="group relative border rounded-lg p-4 hover:border-primary/50 transition-colors">
      <div className="flex items-start gap-4">
        <div className="cursor-grab active:cursor-grabbing">
          <GripVertical className="h-5 w-5 text-muted-foreground" />
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold">{experience.position}</h3>
              <p className="text-sm text-muted-foreground">{experience.company}</p>
              {experience.location && (
                <p className="text-xs text-muted-foreground">{experience.location}</p>
              )}
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button variant="ghost" size="icon" onClick={onEdit}>
                <Pencil className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={onDelete}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            {experience.startDate} - {experience.endDate}
            {experience.current && ' (Current)'}
          </p>
          {experience.highlights.length > 0 && (
            <ul className="mt-3 space-y-1">
              {experience.highlights.map((highlight, index) => (
                <li key={index} className="text-sm flex items-start gap-2">
                  <span className="text-muted-foreground mt-1">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

// Experience Form Component
function ExperienceForm({
  editingId,
  onSave,
  onCancel,
}: {
  editingId: string | null
  onSave: () => void
  onCancel: () => void
}) {
  const experience = useResumeStore((state) => state.experience)
  const addExperience = useResumeStore((state) => state.addExperience)
  const updateExperience = useResumeStore((state) => state.updateExperience)

  const editingExp = editingId ? experience.find((e) => e.id === editingId) : null

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<ExperienceFormData>({
    resolver: zodResolver(experienceSchema),
    defaultValues: editingExp ? {
      ...editingExp,
      current: editingExp.current || false,
      highlights: editingExp.highlights || [],
    } : {
      id: '',
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      highlights: [],
      description: '',
    },
  })

  const isCurrent = watch('current')
  const [highlights, setHighlights] = useState<string[]>(editingExp?.highlights || [])
  const [currentHighlight, setCurrentHighlight] = useState('')

  const onSubmit = (data: ExperienceFormData) => {
    const expData = {
      ...data,
      highlights,
      current: data.current || false,
      endDate: data.current ? 'Present' : data.endDate,
    }

    if (editingId) {
      updateExperience(editingId, expData)
    } else {
      addExperience(expData)
    }
    onSave()
  }

  const addHighlight = () => {
    if (currentHighlight.trim()) {
      setHighlights([...highlights, currentHighlight.trim()])
      setCurrentHighlight('')
    }
  }

  const removeHighlight = (index: number) => {
    setHighlights(highlights.filter((_, i) => i !== index))
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Company & Position */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="company" className="required text-sm font-semibold text-gray-700">
            Company
          </Label>
          <Input
            id="company"
            placeholder="Tata Consultancy Services"
            {...register('company')}
            className="h-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
          {errors.company && <p className="text-sm text-destructive">{errors.company.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="position" className="required text-sm font-semibold text-gray-700">
            Position / Job Title
          </Label>
          <Input
            id="position"
            placeholder="Senior Software Developer"
            {...register('position')}
            className="h-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
          {errors.position && <p className="text-sm text-destructive">{errors.position.message}</p>}
        </div>
      </div>

      {/* Location */}
      <div className="space-y-2">
        <Label htmlFor="location" className="text-sm font-semibold text-gray-700">Location</Label>
        <Input
          id="location"
          placeholder="Hyderabad, Telangana"
          {...register('location')}
          className="h-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
        />
        {errors.location && <p className="text-sm text-destructive">{errors.location.message}</p>}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="startDate" className="required text-sm font-semibold text-gray-700">
            Start Date
          </Label>
          <Input
            id="startDate"
            type="month"
            placeholder="YYYY-MM"
            {...register('startDate')}
            className="h-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
          {errors.startDate && (
            <p className="text-sm text-destructive">{errors.startDate.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="endDate" className={cn(!isCurrent && 'required', 'text-sm font-semibold text-gray-700')}>
            End Date
          </Label>
          <Input
            id="endDate"
            type="month"
            placeholder="YYYY-MM"
            {...register('endDate')}
            disabled={isCurrent}
            className="h-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 disabled:bg-gray-100"
          />
          {errors.endDate && <p className="text-sm text-destructive">{errors.endDate.message}</p>}
        </div>
      </div>

      {/* Current Position */}
      <div className="flex items-center gap-3 p-3 bg-purple-50 border-2 border-purple-200 rounded-lg">
        <input
          type="checkbox"
          id="current"
          {...register('current')}
          onChange={(e) => {
            setValue('current', e.target.checked)
            if (e.target.checked) {
              setValue('endDate', 'Present')
            }
          }}
          className="h-5 w-5 text-purple-600 border-2 border-purple-300 rounded focus:ring-2 focus:ring-purple-500"
        />
        <Label htmlFor="current" className="font-semibold text-purple-700 cursor-pointer">
          I currently work here
        </Label>
      </div>

      {/* Achievements/Highlights */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold text-gray-700">Key Achievements</Label>
        <div className="flex gap-2">
          <Input
            placeholder="Add an achievement or responsibility..."
            value={currentHighlight}
            onChange={(e) => setCurrentHighlight(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addHighlight())}
            className="h-10 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
          <Button
            type="button"
            onClick={addHighlight}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        {highlights.length > 0 && (
          <ul className="space-y-2 mt-3">
            {highlights.map((highlight, index) => (
              <li key={index} className="flex items-start gap-2 text-sm bg-purple-50 border border-purple-200 p-3 rounded">
                <span className="flex-1 text-gray-900">{highlight}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 hover:bg-red-100"
                  onClick={() => removeHighlight(index)}
                >
                  <Trash2 className="h-3 w-3 text-red-600" />
                </Button>
              </li>
            ))}
          </ul>
        )}
        {highlights.length === 0 && (
          <p className="text-xs text-gray-500 italic">Add 3-5 bullet points highlighting your achievements and responsibilities</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-6 border-t-2 border-gray-200">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="border-2 border-gray-300 hover:bg-gray-50"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 text-white shadow-md"
        >
          {editingId ? 'Update' : 'Add'} Experience
        </Button>
      </div>
    </form>
  )
}
