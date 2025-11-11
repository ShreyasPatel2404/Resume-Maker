/**
 * ResumePreview.jsx
 *
 * Component for rendering a live preview of the resume.
 *
 * Data Flow:
 * - Receives resume data as a prop.
 * - Renders resume sections and applies selected template and color scheme.
 */
import React from 'react';
import { MapPin, Mail, Phone, Globe, Linkedin, Github } from 'lucide-react';
import { colorSchemes } from '../types/resume';

/**
 * ResumePreview component
 * Renders a live preview of the resume using provided data.
 */
export default function ResumePreview({ data }) {
  const { personalInfo, experience, education, projects = [], certifications = [], languages = [], skills, template, colorScheme } = data;

  const currentColorScheme = colorSchemes.find(cs => cs.id === colorScheme) || colorSchemes[0];

  /**
   * Formats a date string as 'MMM YYYY'.
   */
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString + '-01');
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  /**
   * Returns style settings for the selected template and color scheme.
   */
  const getTemplateStyles = () => {
    switch (template) {
      case 'classic':
        return {
          headerBg: 'bg-white',
          headerBorder: `border-b-2`,
          headerBorderColor: currentColorScheme.primary,
          nameColor: 'text-gray-900',
          sectionHeaderBg: 'bg-gray-100',
          sectionHeaderColor: 'text-gray-900'
        };
      case 'creative':
        return {
          headerBg: currentColorScheme.primary,
          headerBorder: '',
          headerBorderColor: '',
          nameColor: 'text-white',
          sectionHeaderBg: currentColorScheme.primary,
          sectionHeaderColor: 'text-white'
        };
      case 'minimal':
        return {
          headerBg: 'bg-white',
          headerBorder: 'border-b',
          headerBorderColor: 'border-gray-200',
          nameColor: 'text-gray-900',
          sectionHeaderBg: 'bg-white',
          sectionHeaderColor: 'text-gray-900'
        };
      default: // modern
        return {
          headerBg: 'bg-white',
          headerBorder: 'border-b-2',
          headerBorderColor: currentColorScheme.primary,
          nameColor: 'text-gray-900',
          sectionHeaderBg: 'bg-white',
          sectionHeaderColor: 'text-gray-900'
        };
    }
  };

  const templateStyles = getTemplateStyles();

  return (
    <div 
      id="resume-preview" 
      className="bg-white shadow-lg rounded-lg p-8 max-w-4xl mx-auto"
      style={{ minHeight: '11in', width: '8.5in', fontSize: '14px', lineHeight: '1.4' }}
    >
      {/* Header */}
      <div 
        className={`${templateStyles.headerBg} ${templateStyles.headerBorder} pb-6 mb-6 ${template === 'creative' ? 'text-white p-6 -m-8 mb-6' : ''}`}
        style={{ 
          borderColor: template !== 'minimal' ? currentColorScheme.primary : undefined,
          backgroundColor: template === 'creative' ? currentColorScheme.primary : undefined
        }}
      >
        <h1 className={`text-3xl font-bold ${templateStyles.nameColor} mb-1`}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {personalInfo.jobTitle && (
          <div className={`text-sm ${template === 'creative' ? 'text-white/90' : 'text-gray-700'} mb-2`}>{personalInfo.jobTitle}</div>
        )}
        <div className={`flex flex-wrap gap-4 text-sm ${template === 'creative' ? 'text-white' : 'text-gray-600'}`}>
          {personalInfo.email && (
            <div className="flex items-center gap-1">
              <Mail size={14} />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-1">
              <Phone size={14} />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span>{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.website && (
            <div className="flex items-center gap-1">
              <Globe size={14} />
              <span>{personalInfo.website}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center gap-1">
              <Linkedin size={14} />
              <span>{personalInfo.linkedin}</span>
            </div>
          )}
          {personalInfo.github && (
            <div className="flex items-center gap-1">
              <Github size={14} />
              <span>{personalInfo.github}</span>
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <div className="mb-6">
          <h2 
            className={`text-lg font-semibold ${templateStyles.sectionHeaderColor} mb-2 pb-1 ${template === 'creative' ? 'text-white px-3 py-1 rounded' : 'border-b border-gray-300'}`}
            style={{ 
              backgroundColor: template === 'creative' ? currentColorScheme.primary : undefined,
              color: template === 'creative' ? 'white' : currentColorScheme.primary
            }}
          >
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 
            className={`text-lg font-semibold ${templateStyles.sectionHeaderColor} mb-3 pb-1 ${template === 'creative' ? 'text-white px-3 py-1 rounded' : 'border-b border-gray-300'}`}
            style={{ 
              backgroundColor: template === 'creative' ? currentColorScheme.primary : undefined,
              color: template === 'creative' ? 'white' : currentColorScheme.primary
            }}
          >
            Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className="mb-4">
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                    <p className="text-gray-700">{exp.company}{exp.location && `, ${exp.location}`}</p>
                  </div>
                  <p className="text-sm text-gray-600 text-right">
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                  </p>
                </div>
                {exp.description && (
                  <p className="text-gray-700 text-sm mt-2 leading-relaxed">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          <h2 
            className={`text-lg font-semibold ${templateStyles.sectionHeaderColor} mb-3 pb-1 ${template === 'creative' ? 'text-white px-3 py-1 rounded' : 'border-b border-gray-300'}`}
            style={{ 
              backgroundColor: template === 'creative' ? currentColorScheme.primary : undefined,
              color: template === 'creative' ? 'white' : currentColorScheme.primary
            }}
          >
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                    <p className="text-gray-700">{edu.school}{edu.location && `, ${edu.location}`}</p>
                    {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
                  </div>
                  <p className="text-sm text-gray-600">{formatDate(edu.graduationDate)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-6">
          <h2 
            className={`text-lg font-semibold ${templateStyles.sectionHeaderColor} mb-3 pb-1 ${template === 'creative' ? 'text-white px-3 py-1 rounded' : 'border-b border-gray-300'}`}
            style={{ 
              backgroundColor: template === 'creative' ? currentColorScheme.primary : undefined,
              color: template === 'creative' ? 'white' : currentColorScheme.primary
            }}
          >
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((p) => (
              <div key={p.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{p.title}</h3>
                    {p.tech && <p className="text-sm text-gray-600">{p.tech}</p>}
                  </div>
                  {p.link && <a href={p.link} className="text-blue-600 text-sm" target="_blank" rel="noreferrer">Link</a>}
                </div>
                {p.description && <p className="text-gray-700 text-sm leading-relaxed mt-1">{p.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div className="mb-6">
          <h2 
            className={`text-lg font-semibold ${templateStyles.sectionHeaderColor} mb-3 pb-1 ${template === 'creative' ? 'text-white px-3 py-1 rounded' : 'border-b border-gray-300'}`}
            style={{ 
              backgroundColor: template === 'creative' ? currentColorScheme.primary : undefined,
              color: template === 'creative' ? 'white' : currentColorScheme.primary
            }}
          >
            Certifications
          </h2>
          <div className="space-y-2">
            {certifications.map((c) => (
              <div key={c.id} className="flex justify-between">
                <div>
                  <span className="font-medium text-gray-900">{c.name}</span>
                  {c.issuer && <span className="text-gray-700">, {c.issuer}</span>}
                  {c.credentialId && <span className="text-gray-600 text-sm"> — {c.credentialId}</span>}
                </div>
                <div className="text-sm text-gray-600">
                  {c.date && new Date(c.date + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <div className="mb-6">
          <h2 
            className={`text-lg font-semibold ${templateStyles.sectionHeaderColor} mb-3 pb-1 ${template === 'creative' ? 'text-white px-3 py-1 rounded' : 'border-b border-gray-300'}`}
            style={{ 
              backgroundColor: template === 'creative' ? currentColorScheme.primary : undefined,
              color: template === 'creative' ? 'white' : currentColorScheme.primary
            }}
          >
            Languages
          </h2>
          <div className="flex flex-wrap gap-2">
            {languages.map((l) => (
              <span key={l.id} className="px-2 py-1 rounded border border-gray-300 text-sm">
                {l.name}{l.level ? ` — ${l.level}` : ''}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div>
          <h2 
            className={`text-lg font-semibold ${templateStyles.sectionHeaderColor} mb-3 pb-1 ${template === 'creative' ? 'text-white px-3 py-1 rounded' : 'border-b border-gray-300'}`}
            style={{ 
              backgroundColor: template === 'creative' ? currentColorScheme.primary : undefined,
              color: template === 'creative' ? 'white' : currentColorScheme.primary
            }}
          >
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 rounded-full text-sm font-medium"
                style={{ 
                  backgroundColor: `${currentColorScheme.primary}20`,
                  color: currentColorScheme.primary
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
