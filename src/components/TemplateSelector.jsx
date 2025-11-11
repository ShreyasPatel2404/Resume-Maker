/**
 * TemplateSelector.jsx
 *
 * Component for selecting resume templates and color schemes.
 *
 * Data Flow:
 * - Receives selected template, color scheme, and change handlers as props.
 * - Displays available templates and color schemes for user selection.
 */
import React from 'react';
import { Check, Palette } from 'lucide-react';
import { resumeTemplates, colorSchemes } from '../types/resume';

/**
 * TemplateSelector component
 * Allows user to select a resume template and color scheme.
 */
export default function TemplateSelector({
  selectedTemplate,
  selectedColorScheme,
  onTemplateChange,
  onColorSchemeChange
}) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Resume Template</h2>
      
      {/* Template Selection */}
      <div className="mb-6">
        <h3 className="text-md font-medium text-gray-700 mb-3">Choose Template</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resumeTemplates.map((template) => (
            <div
              key={template.id}
              onClick={() => onTemplateChange(template.id)}
              className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                selectedTemplate === template.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {selectedTemplate === template.id && (
                <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1">
                  <Check size={14} />
                </div>
              )}
              <div className="h-24 bg-gray-100 rounded mb-3 flex items-center justify-center">
                <div className="text-xs text-gray-500 text-center px-2">
                  {template.preview}
                </div>
              </div>
              <h4 className="font-medium text-gray-900 mb-1">{template.name}</h4>
              <p className="text-sm text-gray-600">{template.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Color Scheme Selection */}
      <div>
        <h3 className="text-md font-medium text-gray-700 mb-3 flex items-center gap-2">
          <Palette size={18} />
          Color Scheme
        </h3>
        <div className="flex flex-wrap gap-3">
          {colorSchemes.map((scheme) => (
            <button
              key={scheme.id}
              onClick={() => onColorSchemeChange(scheme.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md border transition-all ${
                selectedColorScheme === scheme.id
                  ? 'border-gray-400 bg-gray-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: scheme.primary }}
              />
              <span className="text-sm font-medium">{scheme.name}</span>
              {selectedColorScheme === scheme.id && (
                <Check size={14} className="text-green-600" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
