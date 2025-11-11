/**
 * Section.jsx
 *
 * Collapsible section component for grouping content.
 *
 * Data Flow:
 * - Receives title, subtitle, actions, and children as props.
 * - Manages open/close state for content visibility.
 */
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Section component
 * Collapsible card section for grouping content.
 */
export default function Section({ id, title, subtitle, defaultOpen = true, actions = null, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section id={id} className="card p-0 overflow-hidden">
      <div className="w-full flex items-center justify-between px-5 py-4">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="text-left flex-1 hover:opacity-90"
          aria-expanded={open}
          aria-controls={`${id}-content`}
        >
          <div>
            <h3 className="text-lg font-semibold text-[rgb(var(--fg))]">{title}</h3>
            {subtitle && <p className="text-sm text-[rgb(var(--fg-secondary))] mt-0.5">{subtitle}</p>}
          </div>
        </button>
        {actions}
        <ChevronDown size={18} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </div>
      <div id={`${id}-content`} className={`${open ? 'block' : 'hidden'} border-t border-[rgb(var(--border))]/60`}>
        <div className="p-5">{children}</div>
      </div>
    </section>
  );
}