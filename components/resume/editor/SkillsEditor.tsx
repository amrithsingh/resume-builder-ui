'use client'

// Skills Editor Component
// Manage skill categories with add/edit/delete functionality

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useResumeStore } from '@/lib/store/resume-store'
import { skillCategorySchema } from '@/lib/validations/resume-schema'
import type { SkillCategoryFormData } from '@/lib/validations/resume-schema'
import type { SkillCategory } from '@/types/resume'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Plus, Pencil, Trash2, Code } from 'lucide-react'

export function SkillsEditor() {
  const skills = useResumeStore((state) => state.skills)
  const deleteSkillCategory = useResumeStore((state) => state.deleteSkillCategory)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  return (
    <Card className="p-8 shadow-lg border-2 border-gray-200 hover:border-purple-200 transition-colors bg-white">
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-4 border-b-2 border-purple-100">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Code className="h-6 w-6 text-purple-600" />
              Skills
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Organize skills by category
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={() => setEditingId(null)}
                className="bg-purple-600 hover:bg-purple-700 text-white shadow-md"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Category
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-xl bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-900">
                  {editingId ? 'Edit Skill Category' : 'Add Skill Category'}
                </DialogTitle>
              </DialogHeader>
              <SkillCategoryForm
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

        {/* Skills List */}
        <div className="space-y-4">
          {skills.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed rounded-lg">
              <Code className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-2">No skills added yet</p>
              <p className="text-sm text-muted-foreground">
                Click "Add Category" to organize your skills
              </p>
            </div>
          ) : (
            skills.map((category) => (
              <SkillCategoryCard
                key={category.id}
                category={category}
                onEdit={() => {
                  setEditingId(category.id)
                  setIsDialogOpen(true)
                }}
                onDelete={() => deleteSkillCategory(category.id)}
              />
            ))
          )}
        </div>
      </div>
    </Card>
  )
}

// Skill Category Card Component
function SkillCategoryCard({
  category,
  onEdit,
  onDelete,
}: {
  category: SkillCategory
  onEdit: () => void
  onDelete: () => void
}) {
  return (
    <div className="group relative border rounded-lg p-4 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold">{category.category}</h3>
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button variant="ghost" size="icon" onClick={onEdit}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={onDelete}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill, index) => (
          <Badge key={index} variant="secondary">
            {skill}
          </Badge>
        ))}
      </div>
    </div>
  )
}

// Skill Category Form Component
function SkillCategoryForm({
  editingId,
  onSave,
  onCancel,
}: {
  editingId: string | null
  onSave: () => void
  onCancel: () => void
}) {
  const skills = useResumeStore((state) => state.skills)
  const addSkillCategory = useResumeStore((state) => state.addSkillCategory)
  const updateSkillCategory = useResumeStore((state) => state.updateSkillCategory)

  const editingCategory = editingId ? skills.find((s) => s.id === editingId) : null

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<SkillCategoryFormData>({
    resolver: zodResolver(skillCategorySchema),
    mode: 'onChange',
    defaultValues: editingCategory || {
      id: '',
      category: '',
      skills: [],
    },
  })

  const [skillsList, setSkillsList] = useState<string[]>(editingCategory?.skills || [])
  const [currentSkill, setCurrentSkill] = useState('')

  const onSubmit = (data: SkillCategoryFormData) => {
    // Validate that we have at least one skill
    if (skillsList.length === 0) {
      return
    }

    const categoryData = {
      ...data,
      skills: skillsList,
    }

    if (editingId) {
      updateSkillCategory(editingId, categoryData)
    } else {
      addSkillCategory(categoryData)
    }

    // Reset form and close dialog
    setSkillsList([])
    setCurrentSkill('')
    onSave()
  }

  const addSkill = () => {
    if (currentSkill.trim() && !skillsList.includes(currentSkill.trim())) {
      const updatedSkills = [...skillsList, currentSkill.trim()]
      setSkillsList(updatedSkills)
      setValue('skills', updatedSkills, { shouldValidate: true })
      setCurrentSkill('')
    }
  }

  const removeSkill = (index: number) => {
    const updatedSkills = skillsList.filter((_, i) => i !== index)
    setSkillsList(updatedSkills)
    setValue('skills', updatedSkills, { shouldValidate: true })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Category Name */}
      <div className="space-y-2">
        <Label htmlFor="category" className="required">
          Category Name
        </Label>
        <Input
          id="category"
          placeholder="e.g., Programming Languages, Frameworks, Tools"
          {...register('category')}
        />
        {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
        <p className="text-xs text-muted-foreground">
          Examples: Programming Languages, Frameworks, Tools, Soft Skills
        </p>
      </div>

      {/* Skills */}
      <div className="space-y-2">
        <Label className="required">Skills</Label>
        <div className="flex gap-2">
          <Input
            placeholder="Add a skill..."
            value={currentSkill}
            onChange={(e) => setCurrentSkill(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
            className="h-10 border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
          <Button
            type="button"
            onClick={addSkill}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
        {skillsList.length === 0 && (
          <p className="text-sm text-destructive">At least one skill is required</p>
        )}
        {skillsList.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2 p-3 bg-muted rounded">
            {skillsList.map((skill, index) => (
              <Badge key={index} variant="secondary" className="gap-1">
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(index)}
                  className="ml-1 hover:text-destructive"
                >
                  ×
                </button>
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-4 border-t">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="border-2 border-gray-300"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={skillsList.length === 0}
          className="bg-purple-600 hover:bg-purple-700 text-white disabled:bg-gray-400"
        >
          {editingId ? 'Update' : 'Add'} Category
        </Button>
      </div>
    </form>
  )
}
