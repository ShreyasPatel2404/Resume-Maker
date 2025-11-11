import React, { createContext, useContext, useState } from 'react';

const BlogContext = createContext(null);
export function BlogProvider({ children }){
  const [state, setState] = useState({ posts: [] });
  return (
    <BlogContext.Provider value={{ state, setState }}>
      {children}
    </BlogContext.Provider>
  );
}
export function useBlogContext(){ return useContext(BlogContext); }
