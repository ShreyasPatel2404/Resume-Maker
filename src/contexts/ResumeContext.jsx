import React, { createContext, useContext, useState } from 'react';

const ResumeContext = createContext(null);
export function ResumeProvider({ children }){
  const [resumeData, setResumeData] = useState({});
  return (
    <ResumeContext.Provider value={{ resumeData, setResumeData }}>
      {children}
    </ResumeContext.Provider>
  );
}
export function useResumeContext(){ return useContext(ResumeContext); }
