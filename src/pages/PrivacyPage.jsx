/**
 * PrivacyPage.jsx
 *
 * Privacy policy and data usage information for users.
 *
 * Data Flow:
 * - Static content describing privacy practices.
 */
import React from 'react';

/**
 * PrivacyPage component
 * Displays privacy policy and related information.
 */
export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-50/60 to-emerald-50/60 border-b border-[rgb(var(--border))]/60">
        <div className="container-pro section-padding text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold gradient-text mb-4">Privacy Policy</h1>
          <p className="text-lg text-[rgb(var(--fg-secondary))] max-w-3xl mx-auto text-balance">
            Your privacy matters. We are committed to protecting your personal information and being transparent about how we use it.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container-pro py-16 animate-fade-up">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* TOC */}
          <aside className="hidden lg:block">
            <div className="card p-4 sticky top-24">
              <div className="text-sm font-semibold mb-3">On this page</div>
              <ul className="text-sm text-[rgb(var(--fg-secondary))] space-y-2">
                <li><a href="#what-we-collect" className="hover:underline">Information we collect</a></li>
                <li><a href="#how-we-use" className="hover:underline">How we use information</a></li>
                <li><a href="#data-retention" className="hover:underline">Data retention</a></li>
                <li><a href="#your-rights" className="hover:underline">Your rights</a></li>
                <li><a href="#contact-us" className="hover:underline">Contact us</a></li>
              </ul>
            </div>
          </aside>

          <main className="lg:col-span-3 space-y-8">
            <section id="what-we-collect" className="card p-6">
              <h2 className="text-2xl font-bold mb-3">Information we collect</h2>
              <p className="text-[rgb(var(--fg-secondary))] leading-relaxed">
                We may collect account information (name, email), resume content you create, and usage analytics to improve our service. 
                We do not sell your personal information.
              </p>
            </section>
            <section id="how-we-use" className="card p-6">
              <h2 className="text-2xl font-bold mb-3">How we use information</h2>
              <p className="text-[rgb(var(--fg-secondary))] leading-relaxed">
                Information is used to provide and improve the resume builder, personalize your experience, and enable features such as autosave and PDF export.
              </p>
            </section>
            <section id="data-retention" className="card p-6">
              <h2 className="text-2xl font-bold mb-3">Data retention</h2>
              <p className="text-[rgb(var(--fg-secondary))] leading-relaxed">
                We retain your content for as long as your account is active or as needed to provide services to you. You may delete your data at any time.
              </p>
            </section>
            <section id="your-rights" className="card p-6">
              <h2 className="text-2xl font-bold mb-3">Your rights</h2>
              <p className="text-[rgb(var(--fg-secondary))] leading-relaxed">
                You can access, update, download, or delete your data. If you have questions, please contact us.
              </p>
            </section>
            <section id="contact-us" className="card p-6">
              <h2 className="text-2xl font-bold mb-3">Contact</h2>
              <p className="text-[rgb(var(--fg-secondary))] leading-relaxed">
                For privacy inquiries, email us at privacy@example.com.
              </p>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
