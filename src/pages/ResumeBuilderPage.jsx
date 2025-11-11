/**
 * ResumeBuilderPage.jsx
 *
 * Page for building and previewing resumes in real-time.
 *
 * Data Flow:
 * - Uses useResume context to manage resume data.
 * - Renders ResumeBuilder and ResumePreview components.
 */
import React from 'react';
import ResumeBuilder from '../components/resume/ResumeBuilder.jsx';
import ResumePreview from '../components/ResumePreview.jsx';
import { useResume } from '../hooks/useResume';

/**
 * ResumeBuilderPage component
 * Displays the resume builder and preview side by side.
 */
export default function ResumeBuilderPage(){
  const { resumeData, setResumeData } = useResume();
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-br from-blue-50/50 to-emerald-50/50 border-b border-[rgb(var(--border))]/60">
        <div className="container-pro py-10 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">Resume Builder</h1>
          <p className="text-[rgb(var(--fg-secondary))]">Build and preview in real-time</p>
        </div>
      </div>
      <div className="container-pro py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 animate-fade-up">
        <div className="space-y-6">
          <ResumeBuilder data={resumeData} onChange={setResumeData} />
        </div>
        <div className="card p-4 lg:sticky lg:top-8">
          <ResumePreview data={resumeData} />
        </div>
      </div>
    </div>
  );
}
