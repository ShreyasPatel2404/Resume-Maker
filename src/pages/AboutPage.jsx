/**
 * AboutPage.jsx
 *
 * About page describing the app's mission and features.
 *
 * Data Flow:
 * - Static content about the app and its benefits.
 */
import React from 'react';

/**
 * AboutPage component
 * Displays information about the app and its mission.
 */
export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-50/60 to-emerald-50/60 border-b border-[rgb(var(--border))]/60">
        <div className="container-pro section-padding text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold gradient-text mb-4">About Resume Builder</h1>
          <p className="text-lg text-[rgb(var(--fg-secondary))] max-w-2xl mx-auto text-balance">
            We help job seekers craft professional, ATS-friendly resumes in minutes with beautiful templates and a live preview.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container-pro py-16 animate-fade-up">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Mission */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
              <p className="text-[rgb(var(--fg-secondary))] leading-relaxed">
                Building a great resume shouldn’t be hard. Our mission is to make it simple, fast, and enjoyable—
                so you can focus on getting the job you deserve.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card p-6">
                <h3 className="font-semibold text-[rgb(var(--fg))] mb-2">What we offer</h3>
                <ul className="list-disc list-inside text-[rgb(var(--fg-secondary))] space-y-1">
                  <li>Live preview and professional templates</li>
                  <li>Simple forms with autosave</li>
                  <li>Export to PDF in one click</li>
                  <li>Dark mode and accessible design</li>
                </ul>
              </div>
              <div className="card p-6">
                <h3 className="font-semibold text-[rgb(var(--fg))] mb-2">Why it works</h3>
                <ul className="list-disc list-inside text-[rgb(var(--fg-secondary))] space-y-1">
                  <li>Focus on clarity and readability</li>
                  <li>Optimized structure for ATS</li>
                  <li>Low-friction editing UX</li>
                  <li>Modern, consistent visual system</li>
                </ul>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-xl font-bold mb-2">Built with care</h3>
              <p className="text-[rgb(var(--fg-secondary))]">
                This app is crafted with performance, accessibility and developer experience in mind. We iterate
                constantly to improve the builder, templates, and overall user experience.
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="card p-6">
              <h4 className="font-semibold mb-2">Highlights</h4>
              <ul className="text-sm text-[rgb(var(--fg-secondary))] space-y-2">
                <li>⚡ Fast and intuitive</li>
                <li>🎨 Beautiful templates</li>
                <li>🌓 Dark mode support</li>
                <li>📄 One-click PDF export</li>
              </ul>
            </div>
            <div className="card p-6">
              <h4 className="font-semibold mb-2">Get Started</h4>
              <p className="text-sm text-[rgb(var(--fg-secondary))] mb-3">Create your first resume in minutes.</p>
              <a href="/resume" className="btn-primary px-5 py-2 inline-flex">Open Builder</a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
