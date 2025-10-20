# Resume Builder

A modern, professional resume builder application with real-time preview and PDF export capabilities.

## Features

### Core Functionality
- **Real-time Preview**: See your resume update instantly as you type
- **PDF Export**: Download your resume as a professional PDF document
- **Multiple View Modes**: Switch between edit, preview, and split-screen views
- **Auto-save**: Your work is automatically saved to browser storage
- **Keyboard Shortcuts**: Quick access to common actions (Ctrl+S, Ctrl+P, Ctrl+E, Ctrl+H)

### Resume Sections
- **Personal Information**: Name, contact details, social links, professional summary
- **Work Experience**: Job positions with company details, dates, and achievement highlights
- **Education**: Academic qualifications with GPA, honors, and coursework
- **Skills**: Organized by categories with visual badges
- **Customizable Sections**: Enable/disable and reorder sections as needed

### Design & Customization
- **Theme Presets**: Choose from curated 2025 color schemes (Mocha Mousse, Digital Lavender, Professional Navy, etc.)
- **Color Customization**: Select primary and accent colors with preset palettes and custom hex input
- **Typography**: Professional ATS-optimized fonts (Helvetica, Arial, Calibri, Garamond, Georgia)
- **Font Sizing**: Adjustable font sizes from 9pt to 14pt
- **Spacing Controls**: Three layout density options (Tight, Moderate, Spacious)
- **Live Font Preview**: See typography changes in real-time

### User Experience
- **Onboarding Dialog**: First-time user tutorial with feature highlights
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **Page Break Indicator**: Visual warnings when content exceeds one page
- **Zoom Controls**: Adjust preview size from 40% to 150% with "Fit to View" option

### Technical Features
- **Client-side Storage**: All data stored locally in browser
- **Form Validation**: Real-time validation with helpful error messages
- **State Management**: Efficient global state with Zustand
- **Modern UI Components**: Built with ShadCN UI and Radix primitives
- **Animations**: Smooth transitions using Motion library

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS 4
- **UI Components**: ShadCN UI + Radix UI primitives
- **State Management**: Zustand with persistence
- **Forms**: React Hook Form + Zod validation
- **PDF Generation**: React PDF library
- **Animations**: Motion (Framer Motion successor)
- **Icons**: Lucide React

## Future Enhancements

### AI-Powered Features
- **AI-Driven Content Suggestions**: Smart recommendations for bullet points and professional summaries
- **Auto-formatting**: Intelligent text formatting and grammar improvements
- **Skill Recommendations**: Suggest relevant skills based on job title and experience
- **ATS Optimization**: Real-time analysis and suggestions for ATS compatibility scores

### Advanced Functionality
- **Multiple Templates**: Additional modern, creative, and executive resume layouts
- **Cover Letter Builder**: Integrated tool for creating matching cover letters
- **Import/Export**: Support for importing from LinkedIn, Indeed, and other platforms
- **Cloud Sync**: Optional cloud storage for cross-device access
- **Collaboration**: Share resume drafts with mentors or career counselors for feedback
- **Version History**: Track changes and revert to previous versions

### Design & Customization
- **Custom Templates**: User-created template designer with drag-and-drop sections
- **Brand Colors**: Import company brand colors for targeted applications
- **Advanced Typography**: Support for custom fonts and advanced text styling
- **Multi-page Support**: Intelligent handling of resumes longer than one page

### Integration & Export
- **Direct Application**: One-click apply integration with major job boards
- **QR Code**: Add QR codes linking to portfolio or LinkedIn profile
- **Multiple Formats**: Export to DOCX, HTML, and plain text
- **Print Optimization**: Enhanced print layouts with margin controls

### Analytics & Insights
- **Resume Score**: Comprehensive analysis of resume strength and completeness
- **Keyword Matching**: Compare resume against job descriptions
- **Industry Benchmarks**: See how your resume compares to industry standards
- **Application Tracking**: Track where you've sent your resume and follow up dates
