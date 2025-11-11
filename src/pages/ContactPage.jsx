/**
 * ContactPage.jsx
 *
 * Contact form for user feedback and inquiries.
 *
 * Data Flow:
 * - Manages form state and handles submission.
 * - Simulates sending a message and displays status.
 */
import React, { useState } from 'react';

/**
 * ContactPage component
 * Handles contact form state and submission.
 */
export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string }

  /**
   * Handles input changes for the contact form.
   */
  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  /**
   * Handles form submission for sending a message.
   */
  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: 'error', text: 'Please fill out your name, email, and a message.' });
      return;
    }
    setSending(true);
    try {
      // Simulate request
      await new Promise((r) => setTimeout(r, 800));
      setStatus({ type: 'success', text: 'Thanks! Your message has been sent.' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({ type: 'error', text: 'Something went wrong. Please try again.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-50/60 to-emerald-50/60 border-b border-[rgb(var(--border))]/60">
        <div className="container-pro section-padding text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold gradient-text mb-4">Contact Us</h1>
          <p className="text-lg text-[rgb(var(--fg-secondary))] max-w-2xl mx-auto text-balance">
            Have questions or feedback? We’d love to hear from you.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container-pro py-16 animate-fade-up">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={onSubmit} className="card p-6 space-y-4">
              {status && (
                <div className={`p-3 rounded border text-sm ${status.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
                  {status.text}
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    className="w-full rounded-md border-[rgb(var(--border))] bg-[rgb(var(--card))] px-3 py-2"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email *</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    className="w-full rounded-md border-[rgb(var(--border))] bg-[rgb(var(--card))] px-3 py-2"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Subject</label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={onChange}
                  className="w-full rounded-md border-[rgb(var(--border))] bg-[rgb(var(--card))] px-3 py-2"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  rows={6}
                  className="w-full rounded-md border-[rgb(var(--border))] bg-[rgb(var(--card))] px-3 py-2"
                  placeholder="Write your message here"
                  required
                />
              </div>
              <div className="flex items-center justify-end gap-3">
                <button type="reset" className="btn-ghost px-5 py-2">Clear</button>
                <button type="submit" disabled={sending} className="btn-primary px-6 py-2 disabled:opacity-50">
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>

          <aside className="space-y-6">
            <div className="card p-6">
              <h3 className="font-semibold mb-2">Support</h3>
              <p className="text-sm text-[rgb(var(--fg-secondary))] mb-3">We usually reply within 1–2 business days.</p>
              <div className="text-sm text-[rgb(var(--fg-secondary))]">
                <div>Email: support@example.com</div>
              </div>
            </div>
            <div className="card p-6">
              <h3 className="font-semibold mb-2">Resources</h3>
              <ul className="text-sm text-[rgb(var(--fg-secondary))] space-y-2">
                <li><a className="hover:underline" href="/privacy">Privacy Policy</a></li>
                <li><a className="hover:underline" href="/blog">Career Blog</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
