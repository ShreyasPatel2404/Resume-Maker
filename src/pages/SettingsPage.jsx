/**
 * SettingsPage.jsx
 *
 * User settings page for theme and appearance preferences.
 *
 * Data Flow:
 * - Uses ThemeContext to manage theme.
 * - Displays and toggles appearance settings.
 */
import React from 'react';
import { Sun, Bell, Settings, MonitorSmartphone } from 'lucide-react';
import ThemeToggle from '../components/common/ThemeToggle.jsx';
import { useTheme } from '../contexts/ThemeContext.jsx';

/**
 * SettingsPage component
 * Displays and manages user appearance settings.
 */
export default function SettingsPage(){
  const { theme } = useTheme();
  return (
    <div className="container-pro py-12 animate-fade-up">
      <div className="flex items-center gap-3 mb-8">
        <Settings className="text-[rgb(var(--fg))]" />
        <h1 className="text-3xl font-bold gradient-text">Settings</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Appearance */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-[rgb(var(--fg))]">Appearance</h2>
                <p className="text-sm text-[rgb(var(--fg-secondary))]">Customize how the app looks</p>
              </div>
              <ThemeToggle />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-[rgb(var(--border))]/60">
                <div className="flex items-center gap-3">
                  <Sun size={18} className="text-yellow-500" />
                  <div>
                    <div className="font-medium">Current Theme</div>
                    <div className="text-sm text-[rgb(var(--muted))] capitalize">{theme}</div>
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-xl border border-[rgb(var(--border))]/60">
                <div className="flex items-center gap-3">
                  <MonitorSmartphone size={18} className="text-blue-500" />
                  <div>
                    <div className="font-medium">Responsive Layout</div>
                    <div className="text-sm text-[rgb(var(--muted))]">Auto optimized for your device</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <Bell size={18} className="text-emerald-500" />
              <h2 className="text-xl font-bold text-[rgb(var(--fg))]">Notifications</h2>
            </div>
            <div className="space-y-3 text-sm">
              <label className="flex items-center justify-between p-3 rounded-xl border border-[rgb(var(--border))]/60">
                <span>Email updates</span>
                <input type="checkbox" className="form-checkbox h-4 w-4" defaultChecked />
              </label>
              <label className="flex items-center justify-between p-3 rounded-xl border border-[rgb(var(--border))]/60">
                <span>Weekly tips</span>
                <input type="checkbox" className="form-checkbox h-4 w-4" />
              </label>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="font-semibold mb-2">About</h3>
            <p className="text-sm text-[rgb(var(--fg-secondary))]">
              Adjust your preferences to personalize your experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
