
/**
 * BlogNavigation.jsx
 *
 * Purpose: Renders navigation links for blog categories or sections.
 * Data Flow: Static for now; can be extended to accept categories as props.
 */

import React from 'react';
import { Link } from 'react-router-dom';

/**
 * BlogNavigation
 * Renders navigation for blog categories (currently only 'All').
 */
export default function BlogNavigation(){
  return (
    <nav className="flex gap-4 text-sm text-gray-700 mb-4">
      <Link to="/blog" className="hover:underline">All</Link>
    </nav>
  );
}
