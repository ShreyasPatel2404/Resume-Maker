
/**
 * BlogSearch.jsx
 *
 * Purpose: Renders a search input for filtering blog posts.
 * Data Flow: Static for now; can be extended to accept value/onChange props.
 */

import React from 'react';

/**
 * BlogSearch
 * Renders a search input for blog posts.
 */
export default function BlogSearch(){
  return <input className="border rounded px-3 py-2 w-full" placeholder="Search posts..." />;
}
