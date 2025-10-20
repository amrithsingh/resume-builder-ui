// Enhanced Resume PDF Template
// Theme-aware @react-pdf/renderer template for PDF export

import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer'
import type { Resume } from '@/types/resume'
import { getPDFFont } from './font-registration'
import { SPACING_PRESETS } from '../constants/theme-presets'

// Create dynamic styles based on theme
const createStyles = (theme: Resume['theme']) => {
  const spacing = SPACING_PRESETS[theme.spacing]
  const fontFamily = getPDFFont(theme.fontFamily)
  const primaryColor = theme.primaryColor
  const accentColor = theme.accentColor

  return StyleSheet.create({
    page: {
      fontFamily,
      fontSize: theme.fontSize || 11,
      padding: spacing.margin,
      lineHeight: spacing.lineHeight,
      backgroundColor: '#ffffff',
    },
    header: {
      marginBottom: spacing.sectionSpacing,
      textAlign: 'center',
      borderBottomWidth: 2,
      borderBottomColor: primaryColor,
      paddingBottom: 8,
    },
    name: {
      fontSize: theme.fontSize + 9,
      fontWeight: 'bold',
      marginBottom: 6,
      color: primaryColor,
    },
    contactInfo: {
      fontSize: theme.fontSize - 1,
      color: '#4a4a4a',
      marginBottom: 4,
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 8,
      flexWrap: 'wrap',
    },
    contactItem: {
      marginHorizontal: 6,
    },
    separator: {
      fontSize: theme.fontSize - 1,
      color: '#999',
    },
    summary: {
      fontSize: theme.fontSize - 1,
      lineHeight: spacing.lineHeight,
      marginBottom: 12,
      marginTop: 8,
      textAlign: 'justify',
      color: '#2a2a2a',
    },
    section: {
      marginBottom: spacing.sectionSpacing,
    },
    sectionTitle: {
      fontSize: theme.fontSize + 1,
      fontWeight: 'bold',
      marginBottom: 8,
      paddingBottom: 4,
      borderBottomWidth: 1.5,
      borderBottomColor: accentColor,
      color: accentColor,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    entry: {
      marginBottom: 12,
    },
    entryHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 4,
    },
    entryTitle: {
      fontSize: theme.fontSize,
      fontWeight: 'bold',
      color: '#1a1a1a',
    },
    entrySubtitle: {
      fontSize: theme.fontSize - 1,
      color: '#4a4a4a',
      marginBottom: 2,
    },
    entryDate: {
      fontSize: theme.fontSize - 1,
      color: '#666',
      textAlign: 'right',
    },
    bulletList: {
      marginTop: 4,
    },
    bulletItem: {
      flexDirection: 'row',
      marginBottom: 3,
      fontSize: theme.fontSize - 1,
      lineHeight: 1.4,
    },
    bullet: {
      width: 12,
      color: '#666',
    },
    bulletText: {
      flex: 1,
      color: '#2a2a2a',
    },
    skillsContainer: {
      marginBottom: 8,
    },
    skillCategory: {
      flexDirection: 'row',
      marginBottom: 4,
    },
    skillCategoryName: {
      fontSize: theme.fontSize - 1,
      fontWeight: 'bold',
      width: 120,
      color: '#1a1a1a',
    },
    skillsList: {
      fontSize: theme.fontSize - 1,
      flex: 1,
      color: '#2a2a2a',
    },
  })
}

export function ResumePDF({ data }: { data: Resume }) {
  const { personalInfo, experience, education, skills, sections, theme } = data
  const styles = createStyles(theme)

  const enabledSections = sections.filter((s) => s.enabled).sort((a, b) => a.order - b.order)

  return (
    <Document
      title={`${personalInfo.fullName || 'Resume'} - Resume`}
      author={personalInfo.fullName}
      subject="Professional Resume"
      keywords="resume, cv, professional"
      creator="Resume Builder"
      producer="Resume Builder - react-pdf"
    >
      <Page size="LETTER" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>{personalInfo.fullName || 'Your Name'}</Text>

          <View style={styles.contactInfo}>
            {personalInfo.email && <Text style={styles.contactItem}>{personalInfo.email}</Text>}
            {personalInfo.phone && (
              <>
                {personalInfo.email && <Text style={styles.separator}>•</Text>}
                <Text style={styles.contactItem}>{personalInfo.phone}</Text>
              </>
            )}
            {personalInfo.location && (
              <>
                {(personalInfo.email || personalInfo.phone) && (
                  <Text style={styles.separator}>•</Text>
                )}
                <Text style={styles.contactItem}>{personalInfo.location}</Text>
              </>
            )}
          </View>

          {(personalInfo.linkedin || personalInfo.github || personalInfo.portfolio) && (
            <View style={styles.contactInfo}>
              {personalInfo.linkedin && <Text style={styles.contactItem}>{personalInfo.linkedin}</Text>}
              {personalInfo.github && (
                <>
                  {personalInfo.linkedin && <Text style={styles.separator}>•</Text>}
                  <Text style={styles.contactItem}>{personalInfo.github}</Text>
                </>
              )}
              {personalInfo.portfolio && (
                <>
                  {(personalInfo.linkedin || personalInfo.github) && (
                    <Text style={styles.separator}>•</Text>
                  )}
                  <Text style={styles.contactItem}>{personalInfo.portfolio}</Text>
                </>
              )}
            </View>
          )}
        </View>

        {/* Summary */}
        {personalInfo.summary && <Text style={styles.summary}>{personalInfo.summary}</Text>}

        {/* Dynamic Sections */}
        {enabledSections.map((section) => {
          switch (section.type) {
            case 'experience':
              return experience.length > 0 ? (
                <View key={section.id} style={styles.section}>
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                  {experience.map((exp) => (
                    <View key={exp.id} style={styles.entry}>
                      <View style={styles.entryHeader}>
                        <View>
                          <Text style={styles.entryTitle}>{exp.position}</Text>
                          <Text style={styles.entrySubtitle}>{exp.company}</Text>
                          {exp.location && (
                            <Text style={styles.entrySubtitle}>{exp.location}</Text>
                          )}
                        </View>
                        <Text style={styles.entryDate}>
                          {formatDateRange(exp.startDate, exp.endDate)}
                        </Text>
                      </View>
                      {exp.highlights.length > 0 && (
                        <View style={styles.bulletList}>
                          {exp.highlights.map((highlight, idx) => (
                            <View key={idx} style={styles.bulletItem}>
                              <Text style={styles.bullet}>•</Text>
                              <Text style={styles.bulletText}>{highlight}</Text>
                            </View>
                          ))}
                        </View>
                      )}
                    </View>
                  ))}
                </View>
              ) : null

            case 'education':
              return education.length > 0 ? (
                <View key={section.id} style={styles.section}>
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                  {education.map((edu) => (
                    <View key={edu.id} style={styles.entry}>
                      <View style={styles.entryHeader}>
                        <View>
                          <Text style={styles.entryTitle}>{edu.degree}</Text>
                          <Text style={styles.entrySubtitle}>{edu.institution}</Text>
                          <Text style={styles.entrySubtitle}>{edu.field}</Text>
                        </View>
                        <View>
                          <Text style={styles.entryDate}>{formatDate(edu.graduationDate)}</Text>
                          {edu.gpa && (
                            <Text style={styles.entryDate}>GPA: {edu.gpa.toFixed(2)}</Text>
                          )}
                        </View>
                      </View>
                      {edu.honors && edu.honors.length > 0 && (
                        <Text style={styles.entrySubtitle}>
                          Honors: {edu.honors.join(', ')}
                        </Text>
                      )}
                    </View>
                  ))}
                </View>
              ) : null

            case 'skills':
              return skills.length > 0 ? (
                <View key={section.id} style={styles.section}>
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                  {skills.map((category) => (
                    <View key={category.id} style={styles.skillsContainer}>
                      <View style={styles.skillCategory}>
                        <Text style={styles.skillCategoryName}>{category.category}:</Text>
                        <Text style={styles.skillsList}>{category.skills.join(', ')}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              ) : null

            default:
              return null
          }
        })}
      </Page>
    </Document>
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
    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ]
    return `${monthNames[parseInt(month) - 1]} ${year}`
  } catch {
    return dateStr
  }
}
