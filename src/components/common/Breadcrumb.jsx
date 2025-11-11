import React from 'react';
import { Link } from 'react-router-dom';

export default function Breadcrumb({ items = [] }){
  return (
    <nav className="text-sm text-gray-600" aria-label="Breadcrumb">
      <ol className="list-reset flex">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center">
            {item.to ? <Link to={item.to} className="text-blue-600 hover:underline">{item.label}</Link> : <span>{item.label}</span>}
            {idx < items.length - 1 && <span className="mx-2">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
