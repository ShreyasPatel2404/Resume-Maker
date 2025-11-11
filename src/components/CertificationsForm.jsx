/**
 * CertificationsForm.jsx
 *
 * Form for managing certifications in the resume builder.
 *
 * Data Flow:
 * - Receives certifications data and onChange handler as props.
 * - Allows adding, editing, removing, and reordering certifications.
 */
import React from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown, Award } from 'lucide-react';

/**
 * CertificationsForm component
 * Handles adding, editing, removing, and reordering certifications.
 */
export default function CertificationsForm({ data, onChange }) {
  /**
   * Adds a new certification entry.
   */
  const addCert = () => onChange([...(data || []), { id: Date.now().toString(), name: '', issuer: '', date: '', credentialId: '', link: '' }]);
  /**
   * Updates a field of a certification entry by id.
   */
  const update = (id, field, value) => onChange((data || []).map(c => c.id === id ? { ...c, [field]: value } : c));
  /**
   * Removes a certification entry by id.
   */
  const remove = (id) => onChange((data || []).filter(c => c.id !== id));
  /**
   * Moves a certification entry up or down in the list.
   */
  const move = (index, dir) => { const arr = [...(data||[])]; const ni = index+dir; if (ni<0||ni>=arr.length) return; const [it]=arr.splice(index,1); arr.splice(ni,0,it); onChange(arr); };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-[rgb(var(--fg))]">Certifications</h4>
        <button onClick={addCert} className="btn-secondary px-3 py-2 text-sm inline-flex items-center gap-2"><Plus size={16}/> Add Certification</button>
      </div>
      {(data||[]).length===0 ? (
        <div className="text-center py-6 text-[rgb(var(--fg-secondary))] text-sm">Add recognized certifications to boost credibility.</div>
      ) : (
        <div className="space-y-4">
          {(data||[]).map((c,idx) => (
            <div key={c.id} className="border border-[rgb(var(--border))]/60 rounded-lg p-4 bg-[rgb(var(--card-secondary))]/30">
              <div className="flex items-center justify-between mb-3 text-sm">
                <span className="text-[rgb(var(--fg-secondary))]">Certification {idx+1}</span>
                <div className="flex items-center gap-1">
                  <button onClick={()=>move(idx,-1)} className="p-1 text-[rgb(var(--fg-secondary))] hover:text-[rgb(var(--fg))]" title="Move up"><ArrowUp size={16}/></button>
                  <button onClick={()=>move(idx, 1)} className="p-1 text-[rgb(var(--fg-secondary))] hover:text-[rgb(var(--fg))]" title="Move down"><ArrowDown size={16}/></button>
                  <button onClick={()=>remove(c.id)} className="p-1 text-red-600 hover:text-red-700" title="Remove"><Trash2 size={16}/></button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input className="px-3 py-2 rounded-md border border-[rgb(var(--border))]" placeholder="Certification (e.g., AWS Solutions Architect)" value={c.name} onChange={e=>update(c.id,'name',e.target.value)} />
                <input className="px-3 py-2 rounded-md border border-[rgb(var(--border))]" placeholder="Issuer (e.g., Amazon)" value={c.issuer} onChange={e=>update(c.id,'issuer',e.target.value)} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input type="month" className="px-3 py-2 rounded-md border border-[rgb(var(--border))]" value={c.date} onChange={e=>update(c.id,'date',e.target.value)} />
                <input className="px-3 py-2 rounded-md border border-[rgb(var(--border))]" placeholder="Credential ID (optional)" value={c.credentialId} onChange={e=>update(c.id,'credentialId',e.target.value)} />
              </div>
              <input className="w-full px-3 py-2 rounded-md border border-[rgb(var(--border))]" placeholder="Verification link (optional)" value={c.link} onChange={e=>update(c.id,'link',e.target.value)} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
