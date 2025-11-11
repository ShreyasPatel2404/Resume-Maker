/**
 * App.jsx
 *
 * Main component for the Resume Builder page. Handles all resume editing, export, and preview logic.
 *
 * Data Flow:
 * - Receives and updates resume data via useResume context.
 * - Handles export settings, PDF generation, and user authentication for export.
 * - Renders all resume editing forms and preview.
 */
import React, { useState, useRef, useEffect } from 'react';
import { Download, Save, RotateCcw, CheckCircle2, Upload } from 'lucide-react';
import PersonalInfoForm from './components/PersonalInfoForm';
import ExperienceForm from './components/ExperienceForm';
import EducationForm from './components/EducationForm';
import SkillsForm from './components/SkillsForm';
import ProjectsForm from './components/ProjectsForm.jsx';
import CertificationsForm from './components/CertificationsForm.jsx';
import LanguagesForm from './components/LanguagesForm.jsx';
import ResumePreview from './components/ResumePreview';
import TemplateSelector from './components/TemplateSelector';
import AuthModal from './components/AuthModal';
import { defaultResumeData } from './types/resume';
import { useAuth } from './hooks/useAuth';
import { useResume } from './hooks/useResume';
import Section from './components/common/Section.jsx';

/**
 * Main App component for the resume builder.
 * Handles state for export settings, PDF generation, and renders all resume forms and preview.
 */
function App() {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  // Fixed preview scale optimized for layout
  const [pageFormat, setPageFormat] = useState('letter'); // 'letter' | 'a4'
  const [orientation, setOrientation] = useState('portrait'); // 'portrait' | 'landscape'
  const [margin, setMargin] = useState(0.5); // inches
  const [quality, setQuality] = useState(0.98); // 0.8 - 1
  const [scale, setScale] = useState(2); // html2canvas scale 1-3
  const fileInputRef = useRef(null);

  // Load/export settings from resume data or localStorage
  // Load export settings from resume data or localStorage on mount
  useEffect(() => {
    const es = resumeData?.exportSettings;
    const fromLocal = (() => {
      try { return JSON.parse(localStorage.getItem('resumeExportSettings') || 'null'); } catch { return null; }
    })();
    const cfg = es || fromLocal;
    if (cfg) {
      setPageFormat(cfg.pageFormat ?? 'letter');
      setOrientation(cfg.orientation ?? 'portrait');
      setMargin(cfg.margin ?? 0.5);
      setQuality(cfg.quality ?? 0.98);
      setScale(cfg.scale ?? 2);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Save export settings to localStorage when changed
  useEffect(() => {
    const cfg = { pageFormat, orientation, margin, quality, scale };
    try { localStorage.setItem('resumeExportSettings', JSON.stringify(cfg)); } catch {}
  }, [pageFormat, orientation, margin, quality, scale]);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'signup'
  const previewRef = useRef(null);
  
  const { user, isAuthenticated, signOut, loading: authLoading } = useAuth();
  const { resumeData, setResumeData, loading: resumeLoading, saving } = useResume();

  /**
   * Update personal info in resume data
   */
  const handlePersonalInfoChange = (personalInfo) => {
    setResumeData({ ...resumeData, personalInfo });
  };

  /**
   * Update experience in resume data
   */
  const handleExperienceChange = (experience) => {
    setResumeData({ ...resumeData, experience });
  };

  /**
   * Update education in resume data
   */
  const handleEducationChange = (education) => {
    setResumeData({ ...resumeData, education });
  };

  /**
   * Update skills in resume data
   */
  const handleSkillsChange = (skills) => {
    setResumeData({ ...resumeData, skills });
  };

  /**
   * Update projects in resume data
   */
  const handleProjectsChange = (projects) => {
    setResumeData({ ...resumeData, projects });
  };

  /**
   * Update certifications in resume data
   */
  const handleCertificationsChange = (certifications) => {
    setResumeData({ ...resumeData, certifications });
  };

  /**
   * Update languages in resume data
   */
  const handleLanguagesChange = (languages) => {
    setResumeData({ ...resumeData, languages });
  };

  /**
   * Update selected resume template
   */
  const handleTemplateChange = (template) => {
    setResumeData({ ...resumeData, template });
  };

  /**
   * Update selected color scheme for resume
   */
  const handleColorSchemeChange = (colorScheme) => {
    setResumeData({ ...resumeData, colorScheme });
  };


  /**
   * Generate a PDF of the resume preview. Prompts for authentication if not signed in.
   */
  const generatePDF = async () => {
    if (!isAuthenticated) {
      setAuthMode('signin');
      setShowAuthModal(true);
      return;
    }
    if (!previewRef.current) return;
    
    setIsGeneratingPDF(true);
    
    try {
      const ensureHtml2PdfLoaded = () => new Promise((resolve, reject) => {
        if (window.html2pdf) {
          return resolve();
        }
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js';
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load html2pdf.js'));
        document.head.appendChild(script);
      });

      await ensureHtml2PdfLoaded();
      const html2pdf = window.html2pdf;
      const element = previewRef.current;
      const opt = {
        margin: margin,
        filename: `${resumeData.personalInfo.fullName || 'resume'}_resume.pdf`,
        image: { type: 'jpeg', quality: quality },
        html2canvas: { 
          scale: scale,
          useCORS: true,
          letterRendering: true,
          allowTaint: false
        },
        jsPDF: { 
          unit: 'in', 
          format: pageFormat, 
          orientation: orientation 
        }
      };

      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const resetForm = () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      setResumeData(defaultResumeData);
    }
  };

  const saveData = () => {
    // Data is automatically saved
    if (isAuthenticated) {
      alert('Resume data saved to your account!');
    } else {
      alert('Resume data saved locally! Sign in to save to the cloud.');
    }
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(resumeData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resumeData.personalInfo.fullName || 'resume'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJSON = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (data && data.personalInfo && data.experience && data.education && data.skills) {
          setResumeData(data);
          alert('Imported resume data!');
        } else {
          alert('Invalid resume JSON.');
        }
      } catch (e) {
        alert('Failed to parse JSON.');
      }
    };
    reader.readAsText(file);
  };

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveData();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        generatePDF();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [saveData, generatePDF]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50/50 to-emerald-50/50 border-b border-[rgb(var(--border))]/60">
        <div className="container-pro py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
              Professional Resume Builder
            </h1>
            <p className="text-[rgb(var(--fg-secondary))] max-w-2xl mx-auto text-balance">
              Create your perfect resume with our intuitive builder. Fill out the forms, see live preview, and download your professional PDF resume.
            </p>
          </div>
          
          {/* Action Toolbar */}
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={saveData}
              disabled={saving}
              className="btn-secondary px-6 py-3 flex items-center gap-2"
            >
              <Save size={18} />
              {saving ? 'Saving...' : 'Save Progress'}
            </button>
            <button
              onClick={resetForm}
              className="btn-ghost px-6 py-3 flex items-center gap-2 hover:text-red-600"
            >
              <RotateCcw size={18} />
              Reset All
            </button>
            <button
              onClick={generatePDF}
              disabled={!isAuthenticated || isGeneratingPDF}
              title={!isAuthenticated ? 'Sign in to download your resume' : ''}
              className="btn-primary px-8 py-3 flex items-center gap-2 text-lg"
            >
              <Download size={18} />
              {!isAuthenticated ? 'Sign in to Download' : (isGeneratingPDF ? 'Generating...' : 'Download PDF')}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-pro py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <div className="space-y-8">
            <div className="card p-8">
              <div className="flex items-center justify-between">
                <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) importJSON(f); e.target.value=''; }} />
                <div className="text-left">
                  <h2 className="text-2xl font-bold text-[rgb(var(--fg))] mb-1">Let's Build Your Resume</h2>
                  <p className="text-[rgb(var(--fg-secondary))] leading-relaxed">
                    Fill out each section below. Your progress is saved automatically.
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-sm">
                  {saving ? (
                    <span className="inline-flex items-center gap-1 text-[rgb(var(--muted))]">
                      <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                      Saving...
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-emerald-600">
                      <CheckCircle2 size={16} /> Saved
                    </span>
                  )}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button onClick={() => fileInputRef.current?.click()} className="btn-secondary px-4 py-2 inline-flex items-center gap-2">
                  <Upload size={16} /> Import JSON
                </button>
                <button onClick={exportJSON} className="btn-secondary px-4 py-2 inline-flex items-center gap-2">
                  <Download size={16} /> Export JSON
                </button>
              </div>
            </div>

            {/* Quick Nav */}
            <div className="card p-4 hidden md:block">
              <div className="flex flex-wrap gap-3 text-sm">
                {[
                  { id: 'personal-info', label: 'Personal' },
                  { id: 'experience', label: 'Experience' },
                  { id: 'education', label: 'Education' },
                  { id: 'skills', label: 'Skills' },
                  { id: 'projects', label: 'Projects' },
                  { id: 'certifications', label: 'Certifications' },
                  { id: 'languages', label: 'Languages' },
                  { id: 'templates', label: 'Templates' },
                ].map(link => (
                  <button
                    key={link.id}
                    onClick={() => {
                      const el = document.getElementById(link.id);
                      if (!el) return;
                      const y = el.getBoundingClientRect().top + window.scrollY - 80;
                      window.scrollTo({ top: y, behavior: 'smooth' });
                    }}
                    className="px-3 py-1.5 rounded-lg border border-[rgb(var(--border))]/60 hover:bg-[rgb(var(--card-secondary))]"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <Section id="personal-info" title="Personal Information">
              <PersonalInfoForm 
                data={resumeData.personalInfo} 
                onChange={handlePersonalInfoChange}
              />
            </Section>
            
            <Section id="experience" title="Experience">
              <ExperienceForm 
                data={resumeData.experience} 
                onChange={handleExperienceChange}
              />
            </Section>
            
            <Section id="education" title="Education">
              <EducationForm 
                data={resumeData.education} 
                onChange={handleEducationChange}
              />
            </Section>
            
            <Section id="skills" title="Skills">
              <SkillsForm 
                data={resumeData.skills} 
                onChange={handleSkillsChange}
              />
            </Section>

            <Section id="projects" title="Projects">
              <ProjectsForm data={resumeData.projects} onChange={handleProjectsChange} />
            </Section>

            <Section id="certifications" title="Certifications">
              <CertificationsForm data={resumeData.certifications} onChange={handleCertificationsChange} />
            </Section>

            <Section id="languages" title="Languages">
              <LanguagesForm data={resumeData.languages} onChange={handleLanguagesChange} />
            </Section>

            <Section id="templates" title="Template & Colors">
              <TemplateSelector
                selectedTemplate={resumeData.template}
                selectedColorScheme={resumeData.colorScheme}
                onTemplateChange={handleTemplateChange}
                onColorSchemeChange={handleColorSchemeChange}
              />
            </Section>

            {!isAuthenticated && (
              <div className="card p-6 bg-gradient-to-r from-blue-50 to-emerald-50 border-2 border-dashed border-blue-200">
                <div className="text-center">
                  <h3 className="font-semibold text-[rgb(var(--fg))] mb-2">Save Your Progress</h3>
                  <p className="text-sm text-[rgb(var(--fg-secondary))] mb-4">
                    Sign in to save your resume to the cloud, sync across devices, and access premium features.
                  </p>
                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="btn-primary px-6 py-2"
                  >
                    Sign In Now
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Preview Section */}
          <div className="lg:sticky lg:top-8">

            <div className="card overflow-hidden">
              <div className="p-4 border-b border-[rgb(var(--border))]/60 bg-[rgb(var(--bg-secondary))]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <span className="ml-auto text-xs text-[rgb(var(--muted))]">Resume Preview</span>
                </div>
              </div>
          <div className="p-4 bg-white">
                <div 
                  ref={previewRef} 
                  className="transform origin-top-left" 
                  style={{ width: '133.33%', transform: 'scale(0.75)' }}
                >
                  <ResumePreview data={resumeData} />
                </div>
              </div>
            </div>


            {/* Mobile actions */}
            <div className="fixed bottom-4 right-4 z-40 lg:hidden">
              <div className="glass-effect rounded-2xl shadow-lg p-2 flex gap-2">
                <button
                  onClick={saveData}
                  disabled={saving}
                  className="btn-secondary px-4 py-2"
                >
                  <Save size={16} />
                </button>
                <button
                  onClick={generatePDF}
                  disabled={!isAuthenticated || isGeneratingPDF}
                  title={!isAuthenticated ? 'Sign in to download your resume' : ''}
                  className="btn-primary px-4 py-2"
                >
                  <Download size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AuthModal 
        isOpen={showAuthModal} 
        mode={authMode}
        onClose={() => setShowAuthModal(false)}
      />

      {/* Loading Overlay */}
      {isGeneratingPDF && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="card p-8 mx-4 max-w-sm w-full text-center">
            <div className="w-16 h-16 mx-auto mb-4 relative">
              <div className="absolute inset-0 rounded-full border-4 border-blue-200"></div>
              <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>
            </div>
            <h3 className="font-bold text-[rgb(var(--fg))] mb-2">Creating Your Resume</h3>
            <p className="text-sm text-[rgb(var(--fg-secondary))]">Please wait while we generate your professional PDF...</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
