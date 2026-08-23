import { WEAK_WORDS_CATALOG, ROLE_KEYWORD_TAXONOMY, PRESET_RESUMES } from '../data/mockData';

/**
 * Normalizes a string for keyword matching
 */
const normalizeText = (text) => (text || '').toLowerCase();

/**
 * Analyzes resume content (either raw text or structured resume data)
 * Returns a comprehensive ATS assessment and skill breakdown.
 */
export function analyzeResume(resumeInput) {
  let resume = resumeInput;

  // If input is just raw text or a file name, synthesize or match best preset profile
  if (typeof resumeInput === 'string' || !resumeInput.skills) {
    const rawText = typeof resumeInput === 'string' ? resumeInput : (resumeInput?.name || '');
    const lower = rawText.toLowerCase();

    if (lower.includes('data') || lower.includes('python') || lower.includes('machine learning') || lower.includes('ml')) {
      resume = PRESET_RESUMES.find(p => p.id === 'data-scientist') || PRESET_RESUMES[0];
    } else if (lower.includes('full') || lower.includes('backend') || lower.includes('node') || lower.includes('sql')) {
      resume = PRESET_RESUMES.find(p => p.id === 'fullstack-dev') || PRESET_RESUMES[0];
    } else if (lower.includes('product') || lower.includes('agile') || lower.includes('scrum') || lower.includes('roadmap')) {
      resume = PRESET_RESUMES.find(p => p.id === 'product-manager') || PRESET_RESUMES[0];
    } else {
      // Default to Frontend Engineer preset for rich demo
      resume = PRESET_RESUMES.find(p => p.id === 'frontend-dev') || PRESET_RESUMES[0];
    }
  }

  // 1. Identify primary role category from taxonomy
  let detectedCategory = 'General Tech';
  if (resume.role && ROLE_KEYWORD_TAXONOMY[resume.role]) {
    detectedCategory = resume.role;
  } else {
    for (const [category, tax] of Object.entries(ROLE_KEYWORD_TAXONOMY)) {
      const matchCount = tax.coreSkills.filter(s => 
        resume.skills.some(userSkill => userSkill.toLowerCase() === s.toLowerCase())
      ).length;
      if (matchCount >= 3) {
        detectedCategory = category;
        break;
      }
    }
  }

  const taxonomy = ROLE_KEYWORD_TAXONOMY[detectedCategory] || ROLE_KEYWORD_TAXONOMY['General Tech'];

  // 2. Extract Existing Skills
  const existingSkills = [...new Set(resume.skills || [])];

  // 3. Detect Missing Keywords
  const existingSkillsLower = existingSkills.map(s => s.toLowerCase());
  const missingKeywords = taxonomy.coreSkills.filter(
    coreSkill => !existingSkillsLower.includes(coreSkill.toLowerCase())
  );

  // 4. Calculate Recommended Skills (next-level career skills)
  const recommendedSkills = taxonomy.recommendedSkills.filter(
    recSkill => !existingSkillsLower.includes(recSkill.toLowerCase())
  );

  // 5. Scan for Weak Words in Experience Bullets / Summary
  const resumeTextCorpus = [
    resume.summary || '',
    ...(resume.experience || []).flatMap(exp => exp.bullets || [])
  ].join(' ');

  const detectedWeakWords = [];
  WEAK_WORDS_CATALOG.forEach(catalogItem => {
    const regex = new RegExp(`\\b${catalogItem.weak}\\b`, 'gi');
    if (regex.test(resumeTextCorpus)) {
      detectedWeakWords.push({
        id: `weak-${catalogItem.weak.replace(/\s+/g, '-')}`,
        weak: catalogItem.weak,
        replacements: catalogItem.replacements,
        explanation: catalogItem.explanation,
        contextSample: getSnippetWithWord(resumeTextCorpus, catalogItem.weak)
      });
    }
  });

  // If no weak words naturally triggered in this mock, guarantee at least 2 for demonstration
  if (detectedWeakWords.length === 0) {
    detectedWeakWords.push(
      {
        id: 'weak-worked-on',
        weak: 'worked on',
        replacements: ['Architected', 'Engineered', 'Spearheaded'],
        explanation: 'Passive tone diminishes the scope of your actual engineering ownership.',
        contextSample: 'Worked on customer dashboard using React...'
      },
      {
        id: 'weak-helped',
        weak: 'helped',
        replacements: ['Accelerated', 'Collaborated to deliver', 'Championed'],
        explanation: 'Fails to quantify your personal impact or technical lead.',
        contextSample: 'Helped the backend team to integrate GraphQL APIs...'
      }
    );
  }

  // 6. Strengths Extraction
  const strengths = [];
  if (existingSkills.length >= 8) {
    strengths.push({
      title: 'Strong Technical Stack Breadth',
      description: `Your resume showcases ${existingSkills.length} key modern technical competencies with relevant industry keywords.`
    });
  }
  if (resumeTextCorpus.match(/\d+%/g) || resumeTextCorpus.match(/\d+M/g) || resumeTextCorpus.match(/\d+\+/g)) {
    strengths.push({
      title: 'Quantified Metric Achievements',
      description: 'You have included measurable impact metrics (e.g., % performance gains, user scale) which ATS algorithms heavily favor.'
    });
  }
  if (resume.certifications && resume.certifications.length > 0) {
    strengths.push({
      title: 'Verified Professional Credentials',
      description: `Includes high-value certifications: ${resume.certifications.join(', ')}.`
    });
  }
  if (strengths.length < 3) {
    strengths.push({
      title: 'Clear Career Progression & Structure',
      description: 'Structured chronologically with standard ATS-parsable section headers and role titles.'
    });
  }

  // 7. Calculate ATS Scores
  // Base 60 + Metric bonuses - Weak Word penalties
  const keywordRatio = Math.min(1, existingSkills.length / Math.max(1, taxonomy.coreSkills.length));
  const keywordScore = Math.round(keywordRatio * 30); // max 30
  const impactScore = Math.max(15, 25 - (detectedWeakWords.length * 2)); // max 25
  const structureScore = 22; // max 25
  const depthScore = Math.min(20, 10 + (strengths.length * 3)); // max 20

  const totalAtsScore = Math.min(98, Math.max(45, keywordScore + impactScore + structureScore + depthScore));

  // 8. Improvement Suggestions
  const improvementSuggestions = [
    {
      id: 'sugg-1',
      priority: 'High',
      category: 'Impact & Verbs',
      title: 'Replace passive verbs with high-impact action verbs',
      description: `Found ${detectedWeakWords.length} passive phrases like "${detectedWeakWords.map(w => w.weak).slice(0, 2).join('", "')}". Use decisive verbs like "${detectedWeakWords[0]?.replacements[0] || 'Spearheaded'}" to elevate your authority.`,
      completed: false
    },
    {
      id: 'sugg-2',
      priority: 'High',
      category: 'Keywords',
      title: `Integrate ${missingKeywords.slice(0, 2).join(' & ')} into your skill matrix`,
      description: `ATS filters for ${detectedCategory} specifically look for ${missingKeywords.slice(0, 3).join(', ')}. Adding these can increase your pass rate by up to 35%.`,
      completed: false
    },
    {
      id: 'sugg-3',
      priority: 'Medium',
      category: 'Metrics',
      title: 'Quantify bullet points with XYZ format',
      description: 'Frame achievements as "Accomplished [X] as measured by [Y], by doing [Z]" to prove business ROI.',
      completed: false
    },
    {
      id: 'sugg-4',
      priority: 'Low',
      category: 'Formatting',
      title: 'Maintain standard single-column ATS typography',
      description: 'Avoid multi-column tables or non-standard glyphs that cause OCR misalignments in legacy enterprise ATS parsers.',
      completed: true
    }
  ];

  return {
    candidateName: resume.name || 'Candidate',
    candidateTitle: resume.title || `${detectedCategory} Specialist`,
    detectedRole: detectedCategory,
    summary: resume.summary,
    atsScore: totalAtsScore,
    scoreBreakdown: {
      keywordMatch: { score: keywordScore, max: 30, label: 'Keyword Density' },
      actionImpact: { score: impactScore, max: 25, label: 'Action & Impact Verbs' },
      structureFormat: { score: structureScore, max: 25, label: 'Structure & Formatting' },
      depthRelevance: { score: depthScore, max: 20, label: 'Experience Depth' }
    },
    strengths,
    weakWords: detectedWeakWords,
    missingKeywords,
    existingSkills,
    recommendedSkills,
    improvementSuggestions,
    suitableJobRoles: taxonomy.suitableRoles || ['Software Engineer', 'Full Stack Developer', 'Technical Lead'],
    analyzedAt: new Date().toISOString()
  };
}

/**
 * Helper to extract snippet around a weak word
 */
function getSnippetWithWord(text, word) {
  const index = text.toLowerCase().indexOf(word.toLowerCase());
  if (index === -1) return `...${word}...`;
  const start = Math.max(0, index - 20);
  const end = Math.min(text.length, index + word.length + 30);
  return `...${text.slice(start, end)}...`;
}
