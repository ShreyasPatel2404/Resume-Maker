// Resume types converted to JavaScript
// Note: TypeScript interfaces have been removed as they are not needed in JavaScript

// These are just comments for reference - the actual types are now implicit
// PersonalInfo: { fullName: string, email: string, phone: string, location: string, website?: string, linkedin?: string, summary: string }
// Experience: { id: string, position: string, company: string, location: string, startDate: string, endDate: string, current: boolean, description: string }
// Education: { id: string, degree: string, school: string, location: string, graduationDate: string, gpa?: string }
// ResumeData: { personalInfo: PersonalInfo, experience: Experience[], education: Education[], skills: string[], template: string, colorScheme: string }
// ResumeTemplate: { id: string, name: string, description: string, preview: string }

export const defaultResumeData = {
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    summary: ''
  },
  experience: [],
  education: [],
  projects: [],
  certifications: [],
  languages: [],
  skills: [],
  template: 'modern',
  colorScheme: 'blue',
  exportSettings: {
    pageFormat: 'letter',
    orientation: 'portrait',
    margin: 0.5,
    quality: 0.98,
    scale: 2
  }
};

export const resumeTemplates = [
  {
    id: 'modern',
    name: 'Modern Professional',
    description: 'Clean and contemporary design with blue accents',
    preview: 'Modern layout with header section and organized content blocks'
  },
  {
    id: 'classic',
    name: 'Classic Traditional',
    description: 'Traditional format perfect for conservative industries',
    preview: 'Traditional layout with centered header and formal styling'
  },
  {
    id: 'creative',
    name: 'Creative Designer',
    description: 'Bold design with creative elements for design roles',
    preview: 'Creative layout with sidebar and modern typography'
  },
  {
    id: 'minimal',
    name: 'Minimal Clean',
    description: 'Minimalist approach focusing on content clarity',
    preview: 'Clean minimal design with subtle accents'
  }
];

export const colorSchemes = [
  { id: 'blue', name: 'Professional Blue', primary: '#2563eb', secondary: '#1e40af' },
  { id: 'green', name: 'Nature Green', primary: '#059669', secondary: '#047857' },
  { id: 'purple', name: 'Creative Purple', primary: '#7c3aed', secondary: '#6d28d9' },
  { id: 'red', name: 'Bold Red', primary: '#dc2626', secondary: '#b91c1c' },
  { id: 'gray', name: 'Professional Gray', primary: '#374151', secondary: '#1f2937' }
];
