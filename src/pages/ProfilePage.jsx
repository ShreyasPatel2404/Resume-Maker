/**
 * ProfilePage.jsx
 *
 * User profile page for viewing and updating profile information.
 *
 * Data Flow:
 * - Uses useAuth context to get and update user info.
 * - Manages form state and handles profile updates.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../hooks/useAuth';

/**
 * ProfilePage component
 * Displays and updates user profile information.
 */
export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ fullName: '', email: '' });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (user) {
      setForm({ fullName: user.fullName || '', email: user.email || '' });
    }
  }, [user]);

  const createdAt = useMemo(() => user?.createdAt ? new Date(user.createdAt).toLocaleString() : '-', [user]);
  const lastLogin = useMemo(() => user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : '-', [user]);

  /**
   * Handles input changes for the profile form.
   */
  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  /**
   * Handles form submission to update the user profile.
   */
  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setSaving(true);
    try {
      const { error } = await updateProfile({ fullName: form.fullName });
      if (error) {
        setMessage({ type: 'error', text: error.message });
      } else {
        setMessage({ type: 'success', text: 'Profile updated successfully' });
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-up">
      <h1 className="text-3xl font-bold gradient-text mb-6">Your Profile</h1>

      {message && (
        <div className={`mb-4 p-3 rounded border ${message.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={onSubmit} className="card p-6">
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-medium text-[rgb(var(--fg))] mb-1">Full name</label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={onChange}
              className="mt-1 block w-full rounded-md border-[rgb(var(--border))] bg-[rgb(var(--card))] focus:border-blue-500 focus:ring-blue-500"
              placeholder="Your full name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[rgb(var(--fg))] mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              disabled
              className="mt-1 block w-full rounded-md border-[rgb(var(--border))] bg-[rgb(var(--card-secondary))] text-[rgb(var(--muted))]"
            />
            <p className="mt-1 text-xs text-[rgb(var(--muted))]">Email is managed by your account and cannot be changed here.</p>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="btn-primary px-6 py-2 disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </form>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-4">
          <div className="text-sm text-[rgb(var(--fg-secondary))]">Member since</div>
          <div className="text-[rgb(var(--fg))] font-medium">{createdAt}</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-[rgb(var(--fg-secondary))]">Last login</div>
          <div className="text-[rgb(var(--fg))] font-medium">{lastLogin}</div>
        </div>
      </div>
    </div>
  );
}
