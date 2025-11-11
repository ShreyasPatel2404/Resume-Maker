
/**
 * ResumeBuilder.jsx
 *
 * Purpose: Main component for building a resume, composing all resume form sections.
 * Data Flow: Receives resume data and onChange handler, passes data to child forms and updates parent on change.
 */

import React from 'react';
import PersonalInfoForm from '../PersonalInfoForm.jsx';
import ExperienceForm from '../ExperienceForm.jsx';
import EducationForm from '../EducationForm.jsx';
import SkillsForm from '../SkillsForm.jsx';
import TemplateSelector from '../TemplateSelector.jsx';

/**
 * ResumeBuilder
 * Composes all resume form sections and handles data updates.
 * @param {object} data - Resume data
 * @param {function} onChange - Handler for updating resume data
 */
export default function ResumeBuilder({ data, onChange }){
  const handle = (field, value) => onChange?.({ ...data, [field]: value });
  return (
    <div className="space-y-6">
      <PersonalInfoForm data={data.personalInfo || {}} onChange={(v) => handle('personalInfo', v)} />
      <ExperienceForm data={data.experience || []} onChange={(v) => handle('experience', v)} />
      <EducationForm data={data.education || []} onChange={(v) => handle('education', v)} />
      <SkillsForm data={data.skills || []} onChange={(v) => handle('skills', v)} />
      <TemplateSelector selectedTemplate={data.template} selectedColorScheme={data.colorScheme} onTemplateChange={(v)=>handle('template', v)} onColorSchemeChange={(v)=>handle('colorScheme', v)} />
    </div>
  );
}
