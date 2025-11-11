import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function BlogCategoryPage(){
  const { category } = useParams();
  const title = category ? category.replace(/-/g, ' ') : 'Category';
  return (
    <div className="min-h-screen animate-fade-up">
      <div className="bg-gradient-to-r from-blue-50/60 to-emerald-50/60 border-b border-[rgb(var(--border))]/60">
        <div className="container-pro py-12">
          <h1 className="text-4xl font-bold gradient-text mb-2 capitalize">{title}</h1>
          <p className="text-[rgb(var(--fg-secondary))]">Explore posts in this category</p>
        </div>
      </div>
      <div className="container-pro py-12">
        <div className="card p-6 text-center">
          <div className="text-[rgb(var(--fg))] font-medium mb-2">Coming soon</div>
          <p className="text-sm text-[rgb(var(--fg-secondary))] mb-4">Category filtering and listing will appear here.</p>
          <Link to="/blog" className="btn-secondary px-6 py-2">Back to Blog</Link>
        </div>
      </div>
    </div>
  );
}
