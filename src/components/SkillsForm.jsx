/**
 * SkillsForm.jsx
 *
 * Form for managing skills in the resume builder.
 *
 * Data Flow:
 * - Receives skills data and onChange handler as props.
 * - Allows adding and removing skills.
 */
import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

const COMMON_SKILLS = ['JavaScript','React','Node.js','TypeScript','HTML','CSS','Tailwind','Python','Django','SQL','MongoDB','Git','Docker','AWS','Communication','Leadership'];

/**
 * SkillsForm component
 * Handles adding and removing skills for the resume.
 */
export default function SkillsForm({ data, onChange }) {
  const [newSkill, setNewSkill] = useState('');

  /**
   * Adds a new skill to the list.
   */
  const addSkill = () => {
    if (newSkill.trim() && !data.includes(newSkill.trim())) {
      onChange([...data, newSkill.trim()]);
      setNewSkill('');
    }
  };

  /**
   * Removes a skill from the list.
   */
  const removeSkill = (skillToRemove) => {
    onChange(data.filter(skill => skill !== skillToRemove));
  };

  /**
   * Handles Enter key to add a skill.
   */
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Skills</h2>
      
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          placeholder="Enter a skill (e.g., JavaScript, Project Management)"
        />
        <button
          onClick={addSkill}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <Plus size={16} />
          Add
        </button>
      </div>
      {/* Suggestions */}
      <div className="mb-4 flex flex-wrap gap-2">
        {COMMON_SKILLS.filter(s => !data.includes(s)).slice(0, 12).map((s) => (
          <button key={s} onClick={() => onChange([...data, s])} type="button" className="px-2 py-1 rounded-full text-xs border border-[rgb(var(--border))]/60 hover:bg-[rgb(var(--card-secondary))]">
            + {s}
          </button>
        ))}
      </div>

      {data.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No skills added yet. Add your first skill above.</p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {data.map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
            >
              <span>{skill}</span>
              <button
                onClick={() => removeSkill(skill)}
                className="hover:text-blue-900 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
