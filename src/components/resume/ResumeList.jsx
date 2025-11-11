
/**
 * ResumeList.jsx
 *
 * Purpose: Displays a list of saved resumes as cards.
 * Data Flow: Receives array of resumes and onSelect handler as props.
 */

import React from 'react';
import ResumeCard from './ResumeCard.jsx';

/**
 * ResumeList
 * Renders a grid of ResumeCard components for each resume.
 * @param {array} items - List of resumes
 * @param {function} onSelect - Handler for selecting a resume
 */
export default function ResumeList({ items = [], onSelect }){
  if (!items.length) return <p className="text-gray-600">No resumes saved.</p>;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((r) => (
        <ResumeCard key={r._id || r.id} resume={r} onSelect={onSelect} />
      ))}
    </div>
  );
}
