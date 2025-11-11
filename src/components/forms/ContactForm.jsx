
/**
 * ContactForm.jsx
 *
 * Purpose: Renders a form section for contact information in the resume builder.
 * Data Flow: Receives contact data and onChange handler as props, updates parent on input change.
 */

import React from 'react';

/**
 * ContactForm
 * Renders input fields for phone and website, updates parent on change.
 * @param {object} data - Contact info data
 * @param {function} onChange - Handler for updating contact info
 */
export default function ContactForm({ data = {}, onChange }){
  const handle = (field, value) => onChange?.({ ...data, [field]: value });
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold mb-4">Contact Info</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input className="border rounded px-3 py-2" placeholder="Phone" value={data.phone || ''} onChange={e => handle('phone', e.target.value)} />
        <input className="border rounded px-3 py-2" placeholder="Website" value={data.website || ''} onChange={e => handle('website', e.target.value)} />
      </div>
    </div>
  );
}
