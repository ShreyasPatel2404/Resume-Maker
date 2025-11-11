/**
 * Modal.jsx
 *
 * Generic modal dialog component.
 *
 * Data Flow:
 * - Receives isOpen, onClose, and children as props.
 * - Renders children inside a modal overlay.
 */
import React from 'react';

/**
 * Modal component
 * Renders a modal dialog when isOpen is true.
 */
export default function Modal({ isOpen, onClose, children }){
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full p-6" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}
