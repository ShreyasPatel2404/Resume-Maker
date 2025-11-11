/**
 * useResume.js
 *
 * Purpose: Custom React hook for managing resume data, including loading, saving, and syncing with API or localStorage.
 * Data Flow: Loads resume data from API if authenticated, otherwise from localStorage. Exposes resume data and loading/saving state.
 */

import { useState, useEffect } from 'react';
import { defaultResumeData } from '../types/resume';
import { resumeAPI } from '../lib/api';
import { useAuth } from './useAuth';

/**
 * useResume
 * Handles resume data state, loading from API or localStorage, and exposes state and update functions.
 * @returns {object} resumeData, loading, saving, setResumeData, setSaving
 */
export function useResume() {
  const [resumeData, setResumeData] = useState(defaultResumeData);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const { user, isAuthenticated } = useAuth();

  // Load resume from API (if logged in) or localStorage
  useEffect(() => {
    if (isAuthenticated && user) {
      loadResumeData();
    } else {
      // Load from localStorage for non-authenticated users
      const savedData = localStorage.getItem('resumeData');
      if (savedData) {
        try {
          setResumeData(JSON.parse(savedData));
        } catch (error) {
          console.error('Error loading resume data:', error);
        }
      }
    }
  }, [isAuthenticated, user]);

  /**
   * Loads resume data from the API for the authenticated user.
   */
  const loadResumeData = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const response = await resumeAPI.getResumes();
      if (response.success && response.data && response.data.length > 0) {
        const latestResume = response.data[0];
        const loaded = {
          personalInfo: latestResume.personalInfo,
          experience: latestResume.experience,
          education: latestResume.education,
          skills: latestResume.skills,
          template: latestResume.template,
          colorScheme: latestResume.colorScheme
        };
        setResumeData(loaded);
      }
    } catch (error) {
      console.error('Error loading resume:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveResumeData = async (data) => {
    setResumeData(data);

    if (isAuthenticated && user) {
      setSaving(true);
      try {
        await resumeAPI.saveResume({
          title: data.personalInfo.fullName || 'My Resume',
          personalInfo: data.personalInfo,
          experience: data.experience,
          education: data.education,
          projects: data.projects,
          certifications: data.certifications,
          languages: data.languages,
          skills: data.skills,
          template: data.template,
          colorScheme: data.colorScheme,
          exportSettings: data.exportSettings
        });
      } catch (error) {
        console.error('Error saving resume:', error);
      } finally {
        setSaving(false);
      }
    } else {
      // Save to localStorage for non-authenticated users
      try { localStorage.setItem('resumeData', JSON.stringify(data)); } catch {}
    }
  };

  return {
    resumeData,
    setResumeData: saveResumeData,
    loading,
    saving
  };
}
