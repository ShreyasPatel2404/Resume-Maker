
/**
 * ResumeCard.jsx
 *
 * Purpose: Displays a summary card for a single resume.
 * Data Flow: Receives resume object and onSelect handler as props.
 */

import React from 'react';

/**
 * ResumeCard
 * Renders a clickable card for a resume with name and creation date.
 * @param {object} resume - Resume data
 * @param {function} onSelect - Handler for selecting the resume
 */
export default function ResumeCard({ resume, onSelect }){
  return (
    <div className="border rounded p-4 bg-white hover:shadow cursor-pointer" onClick={() => onSelect?.(resume)}>
      <h3 className="font-semibold">{resume?.personalInfo?.fullName || 'Untitled Resume'}</h3>
      <div className="text-xs text-gray-500">{new Date(resume.createdAt || Date.now()).toLocaleString()}</div>
    </div>
  );
}
