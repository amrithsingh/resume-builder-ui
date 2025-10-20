'use client'

// Resume Preview Component
// Live preview of resume with current data

import { useResumeStore } from '@/lib/store/resume-store'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react'
import { format } from 'date-fns'

export function ResumePreview() {
  const personalInfo = useResumeStore((state) => state.personalInfo)
  const experience = useResumeStore((state) => state.experience)
  const education = useResumeStore((state) => state.education)
  const skills = useResumeStore((state) => state.skills)
  const theme = useResumeStore((state) => state.theme)
  const sections = useResumeStore((state) => state.sections)

  const enabledSections = sections.filter((s) => s.enabled).sort((a, b) => a.order - b.order)

  // Map font values to CSS font families
  const getFontFamily = (font: string) => {
    const fontMap: Record<string, string> = {
      helvetica: 'Helvetica, Arial, sans-serif',
      arial: 'Arial, sans-serif',
      calibri: 'Calibri, sans-serif',
      garamond: 'Garamond, serif',
      georgia: 'Georgia, serif',
    }
    return fontMap[font] || 'Helvetica, Arial, sans-serif'
  }

  // Get spacing values
  const getSpacing = (spacing: string) => {
    const spacingMap: Record<string, { gap: string; lineHeight: number; padding: string }> = {
      tight: { gap: '12px', lineHeight: 1.3, padding: '2.5rem' },
      moderate: { gap: '16px', lineHeight: 1.5, padding: '3rem' },
      spacious: { gap: '20px', lineHeight: 1.6, padding: '4rem' },
    }
    return spacingMap[spacing] || spacingMap.moderate
  }

  const spacingConfig = getSpacing(theme.spacing || 'moderate')

  return (
    <Card
      className="bg-white border-none shadow-none"
      style={{
        fontFamily: getFontFamily(theme.fontFamily || 'helvetica'),
        fontSize: `${theme.fontSize || 11}pt`,
        lineHeight: spacingConfig.lineHeight,
        padding: spacingConfig.padding,
      }}
    >
      <div className="max-w-[8.5in] mx-auto" style={{ display: 'flex', flexDirection: 'column', gap: spacingConfig.gap }}>
        {/* Header - Personal Info */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold" style={{ color: theme.primaryColor }}>
            {personalInfo.fullName || 'Your Name'}
          </h1>

          {/* Contact Info */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
            {personalInfo.email && (
              <div className="flex items-center gap-1">
                <Mail className="h-3 w-3" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-1">
                <Phone className="h-3 w-3" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                <span>{personalInfo.location}</span>
              </div>
            )}
          </div>

          {/* Social Links */}
          {(personalInfo.linkedin || personalInfo.github || personalInfo.portfolio || personalInfo.website) && (
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} className="flex items-center gap-1 text-primary hover:underline">
                  <Linkedin className="h-3 w-3" />
                  <span>LinkedIn</span>
                </a>
              )}
              {personalInfo.github && (
                <a href={personalInfo.github} className="flex items-center gap-1 text-primary hover:underline">
                  <Github className="h-3 w-3" />
                  <span>GitHub</span>
                </a>
              )}
              {personalInfo.portfolio && (
                <a href={personalInfo.portfolio} className="flex items-center gap-1 text-primary hover:underline">
                  <Globe className="h-3 w-3" />
                  <span>Portfolio</span>
                </a>
              )}
              {personalInfo.website && (
                <a href={personalInfo.website} className="flex items-center gap-1 text-primary hover:underline">
                  <Globe className="h-3 w-3" />
                  <span>Website</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* Professional Summary */}
        {personalInfo.summary && (
          <>
            <Separator />
            <div>
              <p className="text-sm leading-relaxed">{personalInfo.summary}</p>
            </div>
          </>
        )}

        {/* Dynamic Sections Based on Order */}
        {enabledSections.map((section) => {
          switch (section.type) {
            case 'experience':
              return experience.length > 0 ? (
                <div key={section.id}>
                  <Separator />
                  <SectionTitle title={section.title} color={theme.primaryColor} />
                  <div className="space-y-4">
                    {experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-start mb-1">
                          <div>
                            <h3 className="font-semibold">{exp.position}</h3>
                            <p className="text-sm text-muted-foreground">{exp.company}</p>
                          </div>
                          <div className="text-right text-sm text-muted-foreground">
                            <p>{formatDateRange(exp.startDate, exp.endDate)}</p>
                            {exp.location && <p>{exp.location}</p>}
                          </div>
                        </div>
                        {exp.highlights.length > 0 && (
                          <ul className="mt-2 space-y-1 text-sm">
                            {exp.highlights.map((highlight, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-muted-foreground mt-1">•</span>
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null

            case 'education':
              return education.length > 0 ? (
                <div key={section.id}>
                  <Separator />
                  <SectionTitle title={section.title} color={theme.primaryColor} />
                  <div className="space-y-4">
                    {education.map((edu) => (
                      <div key={edu.id}>
                        <div className="flex justify-between items-start mb-1">
                          <div>
                            <h3 className="font-semibold">{edu.degree}</h3>
                            <p className="text-sm text-muted-foreground">{edu.institution}</p>
                            <p className="text-sm text-muted-foreground">{edu.field}</p>
                          </div>
                          <div className="text-right text-sm text-muted-foreground">
                            <p>{formatDate(edu.graduationDate)}</p>
                            {edu.location && <p>{edu.location}</p>}
                            {edu.gpa && <p>GPA: {edu.gpa.toFixed(2)}</p>}
                          </div>
                        </div>
                        {edu.honors && edu.honors.length > 0 && (
                          <p className="text-sm mt-1">
                            <span className="font-medium">Honors: </span>
                            {edu.honors.join(', ')}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null

            case 'skills':
              return skills.length > 0 ? (
                <div key={section.id}>
                  <Separator />
                  <SectionTitle title={section.title} color={theme.primaryColor} />
                  <div className="space-y-3">
                    {skills.map((category) => (
                      <div key={category.id}>
                        <h3 className="font-semibold text-sm mb-2">{category.category}</h3>
                        <div className="flex flex-wrap gap-2">
                          {category.skills.map((skill, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null

            default:
              return null
          }
        })}

        {/* Empty State */}
        {!personalInfo.fullName && experience.length === 0 && education.length === 0 && skills.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-lg font-medium mb-2">Your resume preview will appear here</p>
            <p className="text-sm">Start filling in your information to see the live preview</p>
          </div>
        )}
      </div>
    </Card>
  )
}

// Section Title Component
function SectionTitle({ title, color }: { title: string; color: string }) {
  return (
    <h2 className="text-lg font-bold mb-3" style={{ color }}>
      {title.toUpperCase()}
    </h2>
  )
}

function formatDateRange(start: string, end: string): string {
  if (!start) return ''

  const startFormatted = formatDate(start)
  const endFormatted = end === 'Present' ? 'Present' : formatDate(end)

  return `${startFormatted} - ${endFormatted}`
}

function formatDate(dateStr: string): string {
  if (!dateStr || dateStr === 'Present') return dateStr

  try {
    const [year, month] = dateStr.split('-')
    const date = new Date(parseInt(year), parseInt(month) - 1)
    return format(date, 'MMM yyyy')
  } catch {
    return dateStr
  }
}
