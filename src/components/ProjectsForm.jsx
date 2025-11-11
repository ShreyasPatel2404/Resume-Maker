/**
 * ProjectsForm.jsx
 *
 * Form for managing project entries in the resume builder.
 *
 * Data Flow:
 * - Receives projects data and onChange handler as props.
 * - Allows adding, editing, removing, and reordering projects.
 */
import React from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown, Link as LinkIcon, Wrench } from 'lucide-react';

/**
 * ProjectsForm component
 * Handles adding, editing, removing, and reordering project entries.
 */
export default function ProjectsForm({ data, onChange }) {
  /**
   * Adds a new project entry.
   */
  const addProject = () => {
    const p = { id: Date.now().toString(), title: '', link: '', tech: '', description: '' };
    onChange([...(data || []), p]);
  };
  /**
   * Updates a field of a project entry by id.
   */
  const update = (id, field, value) => onChange((data || []).map(p => p.id === id ? { ...p, [field]: value } : p));
  /**
   * Removes a project entry by id.
   */
  const remove = (id) => onChange((data || []).filter(p => p.id !== id));
  /**
   * Moves a project entry up or down in the list.
   */
  const move = (index, dir) => {
    const arr = [...(data || [])];
    const ni = index + dir; if (ni < 0 || ni >= arr.length) return;
    const [item] = arr.splice(index, 1); arr.splice(ni, 0, item); onChange(arr);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-[rgb(var(--fg))]">Projects</h4>
        <button onClick={addProject} className="btn-secondary px-3 py-2 text-sm inline-flex items-center gap-2"><Plus size={16}/> Add Project</button>
      </div>
      {(data || []).length === 0 ? (
        <div className="text-center py-6 text-[rgb(var(--fg-secondary))] text-sm">No projects yet. Click "Add Project" to include your best work.</div>
      ) : (
        <div className="space-y-4">
          {data.map((p, idx) => (
            <div key={p.id} className="border border-[rgb(var(--border))]/60 rounded-lg p-4 bg-[rgb(var(--card-secondary))]/30">
              <div className="flex items-center justify-between mb-3 text-sm">
                <span className="text-[rgb(var(--fg-secondary))]">Project {idx+1}</span>
                <div className="flex items-center gap-1">
                  <button onClick={() => move(idx,-1)} className="p-1 text-[rgb(var(--fg-secondary))] hover:text-[rgb(var(--fg))]" title="Move up"><ArrowUp size={16}/></button>
                  <button onClick={() => move(idx, 1)} className="p-1 text-[rgb(var(--fg-secondary))] hover:text-[rgb(var(--fg))]" title="Move down"><ArrowDown size={16}/></button>
                  <button onClick={() => remove(p.id)} className="p-1 text-red-600 hover:text-red-700" title="Remove"><Trash2 size={16}/></button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input className="px-3 py-2 rounded-md border border-[rgb(var(--border))]" placeholder="Project title (e.g., Portfolio Website)" value={p.title} onChange={e=>update(p.id,'title',e.target.value)} />
                <div className="flex items-center gap-2">
                  <LinkIcon size={16} className="text-[rgb(var(--fg-secondary))]"/>
                  <input className="flex-1 px-3 py-2 rounded-md border border-[rgb(var(--border))]" placeholder="URL (optional)" value={p.link} onChange={e=>update(p.id,'link',e.target.value)} />
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <Wrench size={16} className="text-[rgb(var(--fg-secondary))]"/>
                <input className="flex-1 px-3 py-2 rounded-md border border-[rgb(var(--border))]" placeholder="Tech stack (e.g., React, Node, MongoDB)" value={p.tech} onChange={e=>update(p.id,'tech',e.target.value)} />
              </div>

              <textarea className="w-full px-3 py-2 rounded-md border border-[rgb(var(--border))]" rows={3} placeholder="Brief description and impact/results" value={p.description} onChange={e=>update(p.id,'description',e.target.value)} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
