import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRESET_RESUMES } from '../data/mockData';
import { analyzeResume } from '../services/resumeAnalyzer';
import { extractTextFromFile } from '../utils/pdfParser';

const ResumeContext = createContext(null);

const STORAGE_KEY = 'career_sync_ai_state_v1';

export function ResumeProvider({ children }) {
  // Initialize state from localStorage if available, or default to frontend-dev preset
  const [activeResume, setActiveResume] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.activeResume || PRESET_RESUMES[0];
      } catch (e) {
        console.error('Error parsing stored resume state:', e);
      }
    }
    return PRESET_RESUMES[0]; // Alex Morgan (Frontend Engineer)
  });

  const [uploadedFile, setUploadedFile] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.uploadedFile || { name: 'Alex_Morgan_Frontend_Resume.pdf', size: 145200, type: 'application/pdf' };
      } catch (e) {}
    }
    return { name: 'Alex_Morgan_Frontend_Resume.pdf', size: 145200, type: 'application/pdf' };
  });

  const [analysisResult, setAnalysisResult] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.analysisResult) return parsed.analysisResult;
      } catch (e) {}
    }
    return analyzeResume(PRESET_RESUMES[0]);
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [savedJobs, setSavedJobs] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.savedJobs || ['job-1'];
      } catch (e) {}
    }
    return ['job-1'];
  });

  const [completedTasks, setCompletedTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.completedTasks || ['sugg-4'];
      } catch (e) {}
    }
    return ['sugg-4'];
  });

  // Sync to local storage
  useEffect(() => {
    try {
      const stateToPersist = {
        activeResume,
        uploadedFile,
        analysisResult,
        savedJobs,
        completedTasks
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToPersist));
    } catch (e) {
      console.warn('Could not persist to localStorage:', e);
    }
  }, [activeResume, uploadedFile, analysisResult, savedJobs, completedTasks]);

  /**
   * Load a preset profile and automatically trigger analysis
   */
  const loadPreset = (presetId) => {
    const found = PRESET_RESUMES.find(p => p.id === presetId) || PRESET_RESUMES[0];
    setActiveResume(found);
    setUploadedFile({
      name: `${found.name.replace(/\s+/g, '_')}_Resume.pdf`,
      size: 132000 + Math.floor(Math.random() * 40000),
      type: 'application/pdf',
      isPreset: true
    });
    const result = analyzeResume(found);
    setAnalysisResult(result);
    return result;
  };

  /**
   * Analyze custom uploaded resume by extracting its real text content
   */
  const processUploadedResume = async (file, customText = null) => {
    setIsAnalyzing(true);
    setUploadedFile({
      name: file.name,
      size: file.size,
      type: file.type || 'application/pdf',
      lastModified: file.lastModified
    });

    // Multi-step AI analysis simulation delay (800ms)
    await new Promise(resolve => setTimeout(resolve, 800));

    let textToAnalyze = customText;
    if (!textToAnalyze && file instanceof File) {
      textToAnalyze = await extractTextFromFile(file);
    }

    // If text was extracted or passed, analyze the real text; otherwise fallback to structured preset
    const analyzed = analyzeResume(textToAnalyze && textToAnalyze.trim().length > 0 ? textToAnalyze : file.name);
    
    // If analyzed successfully, set active resume representation
    if (analyzed && !analyzed.insufficientText) {
      setActiveResume({
        id: `custom-${Date.now()}`,
        role: analyzed.detectedRole,
        name: analyzed.candidateName,
        title: analyzed.candidateTitle,
        skills: analyzed.existingSkills,
        summary: analyzed.summary
      });
    }

    setAnalysisResult(analyzed);
    setIsAnalyzing(false);
    return analyzed;
  };

  /**
   * Toggle saved/bookmarked job
   */
  const toggleSaveJob = (jobId) => {
    setSavedJobs(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  /**
   * Toggle completion of action checklist item in insights
   */
  const toggleTask = (taskId) => {
    setCompletedTasks(prev => 
      prev.includes(taskId) ? prev.filter(id => id !== taskId) : [...prev, taskId]
    );
  };

  return (
    <ResumeContext.Provider
      value={{
        activeResume,
        uploadedFile,
        analysisResult,
        isAnalyzing,
        savedJobs,
        completedTasks,
        loadPreset,
        processUploadedResume,
        toggleSaveJob,
        toggleTask,
        userSkills: analysisResult?.existingSkills || activeResume?.skills || []
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
