'use client'

// Education Editor Component
// Manage education entries with CRUD operations

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useResumeStore } from '@/lib/store/resume-store'
import { educationSchema } from '@/lib/validations/resume-schema'
import type { Education } from '@/types/resume'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Plus, Pencil, Trash2, GripVertical, GraduationCap } from 'lucide-react'

// Custom form data type to handle optional arrays
type EducationFormData = {
  id: string
  institution: string
  degree: string
  field: string
  location?: string
  graduationDate: string
  gpa?: number
  honors?: string[]
  coursework?: string[]
}

export function EducationEditor() {
  const education = useResumeStore((state) => state.education)
  const deleteEducation = useResumeStore((state) => state.deleteEducation)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  return (
    <Card className="p-8 shadow-lg border-2 border-gray-200 hover:border-purple-200 transition-colors bg-white">
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-4 border-b-2 border-purple-100">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-purple-600" />
              Education
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Add your educational background
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={() => setEditingId(null)}
                className="bg-purple-600 hover:bg-purple-700 text-white shadow-md"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Education
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-900">
                  {editingId ? 'Edit Education' : 'Add Education'}
                </DialogTitle>
              </DialogHeader>
              <EducationForm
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

        {/* Education List */}
        <div className="space-y-4">
          {education.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed rounded-lg">
              <GraduationCap className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-2">No education added yet</p>
              <p className="text-sm text-muted-foreground">
                Click "Add Education" to get started
              </p>
            </div>
          ) : (
            education.map((edu) => (
              <EducationCard
                key={edu.id}
                education={edu}
                onEdit={() => {
                  setEditingId(edu.id)
                  setIsDialogOpen(true)
                }}
                onDelete={() => deleteEducation(edu.id)}
              />
            ))
          )}
        </div>
      </div>
    </Card>
  )
}

// Education Card Display Component
function EducationCard({
  education,
  onEdit,
  onDelete,
}: {
  education: Education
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
              <h3 className="font-semibold">{education.degree}</h3>
              <p className="text-sm text-muted-foreground">{education.institution}</p>
              <p className="text-xs text-muted-foreground">{education.field}</p>
              {education.location && (
                <p className="text-xs text-muted-foreground">{education.location}</p>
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
            Graduated: {education.graduationDate}
            {education.gpa && ` • CGPA: ${education.gpa.toFixed(2)}`}
          </p>
          {education.honors && education.honors.length > 0 && (
            <div className="mt-2">
              <p className="text-xs font-medium">Honors:</p>
              <p className="text-sm">{education.honors.join(', ')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Education Form Component
function EducationForm({
  editingId,
  onSave,
  onCancel,
}: {
  editingId: string | null
  onSave: () => void
  onCancel: () => void
}) {
  const education = useResumeStore((state) => state.education)
  const addEducation = useResumeStore((state) => state.addEducation)
  const updateEducation = useResumeStore((state) => state.updateEducation)

  const editingEdu = editingId ? education.find((e) => e.id === editingId) : null

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EducationFormData>({
    resolver: zodResolver(educationSchema),
    defaultValues: editingEdu ? {
      ...editingEdu,
      honors: editingEdu.honors || [],
      coursework: editingEdu.coursework || [],
    } : {
      id: '',
      institution: '',
      degree: '',
      field: '',
      location: '',
      graduationDate: '',
      gpa: undefined,
      honors: [],
      coursework: [],
    },
  })

  const [honors, setHonors] = useState<string[]>(editingEdu?.honors || [])
  const [currentHonor, setCurrentHonor] = useState('')

  const onSubmit = (data: EducationFormData) => {
    const eduData = {
      ...data,
      honors: honors || [],
      coursework: data.coursework || [],
      gpa: data.gpa ? Number(data.gpa) : undefined,
    }

    if (editingId) {
      updateEducation(editingId, eduData)
    } else {
      addEducation(eduData)
    }
    onSave()
  }

  const addHonor = () => {
    if (currentHonor.trim()) {
      setHonors([...honors, currentHonor.trim()])
      setCurrentHonor('')
    }
  }

  const removeHonor = (index: number) => {
    setHonors(honors.filter((_, i) => i !== index))
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Institution & Degree */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="institution" className="required text-sm font-semibold text-gray-700">
            Institution / University
          </Label>
          <Input
            id="institution"
            placeholder="Indian Institute of Technology, Bombay"
            {...register('institution')}
            className="h-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
          {errors.institution && <p className="text-sm text-destructive">{errors.institution.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="degree" className="required text-sm font-semibold text-gray-700">
            Degree
          </Label>
          <Input
            id="degree"
            placeholder="Bachelor of Technology (B.Tech)"
            {...register('degree')}
            className="h-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
          {errors.degree && <p className="text-sm text-destructive">{errors.degree.message}</p>}
        </div>
      </div>

      {/* Field of Study */}
      <div className="space-y-2">
        <Label htmlFor="field" className="required text-sm font-semibold text-gray-700">
          Field of Study
        </Label>
        <Input
          id="field"
          placeholder="Computer Science"
          {...register('field')}
          className="h-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
        />
        {errors.field && <p className="text-sm text-destructive">{errors.field.message}</p>}
      </div>

      {/* Location, Graduation Date & GPA */}
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="location" className="text-sm font-semibold text-gray-700">Location</Label>
          <Input
            id="location"
            placeholder="Mumbai, Maharashtra"
            {...register('location')}
            className="h-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
          {errors.location && <p className="text-sm text-destructive">{errors.location.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="graduationDate" className="required text-sm font-semibold text-gray-700">
            Graduation Date
          </Label>
          <Input
            id="graduationDate"
            type="month"
            placeholder="YYYY-MM"
            {...register('graduationDate')}
            className="h-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
          {errors.graduationDate && (
            <p className="text-sm text-destructive">{errors.graduationDate.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="gpa" className="text-sm font-semibold text-gray-700">CGPA (Optional)</Label>
          <Input
            id="gpa"
            type="number"
            step="0.01"
            min="0"
            max="10.0"
            placeholder="8.75"
            {...register('gpa', { valueAsNumber: true })}
            className="h-12 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
          {errors.gpa && <p className="text-sm text-destructive">{errors.gpa.message}</p>}
        </div>
      </div>

      {/* Honors */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold text-gray-700">Honors & Awards</Label>
        <div className="flex gap-2">
          <Input
            placeholder="Add an honor or award..."
            value={currentHonor}
            onChange={(e) => setCurrentHonor(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addHonor())}
            className="h-10 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
          <Button
            type="button"
            onClick={addHonor}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        {honors.length > 0 && (
          <ul className="space-y-2 mt-3">
            {honors.map((honor, index) => (
              <li key={index} className="flex items-start gap-2 text-sm bg-purple-50 border border-purple-200 p-3 rounded">
                <span className="flex-1 text-gray-900">{honor}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 hover:bg-red-100"
                  onClick={() => removeHonor(index)}
                >
                  <Trash2 className="h-3 w-3 text-red-600" />
                </Button>
              </li>
            ))}
          </ul>
        )}
        {honors.length === 0 && (
          <p className="text-xs text-gray-500 italic">Add honors, awards, or academic achievements (e.g., Dean's List, Cum Laude)</p>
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
          {editingId ? 'Update' : 'Add'} Education
        </Button>
      </div>
    </form>
  )
}
