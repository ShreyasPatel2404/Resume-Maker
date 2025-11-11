/**
 * LanguagesForm.jsx
 *
 * Form for managing language proficiency entries in the resume builder.
 *
 * Data Flow:
 * - Receives languages data and onChange handler as props.
 * - Allows adding, editing, and removing language entries.
 */
import React from 'react';

const LEVELS = [
  'Native/Bilingual',
  'Fluent',
  'Professional Working',
  'Limited Working',
  'Basic'
];

/**
 * LanguagesForm component
 * Handles adding, editing, and removing language entries.
 */
export default function LanguagesForm({ data, onChange }) {
  /**
   * Adds a new language entry.
   */
  const addLang = () => onChange([...(data || []), { id: Date.now().toString(), name: '', level: 'Fluent' }]);
  /**
   * Updates a field of a language entry by id.
   */
  const update = (id, field, value) => onChange((data || []).map(l => l.id === id ? { ...l, [field]: value } : l));
  /**
   * Removes a language entry by id.
   */
  const remove = (id) => onChange((data || []).filter(l => l.id !== id));

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-[rgb(var(--fg))]">Languages</h4>
        <button onClick={addLang} className="btn-secondary px-3 py-2 text-sm">Add Language</button>
      </div>

      {(data||[]).length===0 ? (
        <div className="text-center py-6 text-[rgb(var(--fg-secondary))] text-sm">List languages and proficiency.</div>
      ) : (
        <div className="space-y-3">
          {(data||[]).map((l) => (
            <div key={l.id} className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
              <input className="px-3 py-2 rounded-md border border-[rgb(var(--border))]" placeholder="Language (e.g., English)" value={l.name} onChange={e=>update(l.id,'name',e.target.value)} />
              <div className="flex items-center gap-2">
                <select className="px-3 py-2 rounded-md border border-[rgb(var(--border))] flex-1" value={l.level} onChange={e=>update(l.id,'level',e.target.value)}>
                  {LEVELS.map(x => <option key={x} value={x}>{x}</option>)}
                </select>
                <button onClick={() => remove(l.id)} className="btn-ghost px-3 py-2 text-red-600">Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
