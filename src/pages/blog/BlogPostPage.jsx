/**
 * BlogPostPage.jsx
 *
 * Displays a single blog post using the BlogPost component.
 *
 * Data Flow:
 * - Renders BlogPost, which fetches and displays the post based on route params.
 */
import React from 'react';
import BlogPost from '../../components/blog/BlogPost.jsx';

/**
 * BlogPostPage component
 * Renders a single blog post page.
 */
export default function BlogPostPage(){
  return (
    <div className="container-pro py-12 animate-fade-up">
      <BlogPost />
    </div>
  );
}
