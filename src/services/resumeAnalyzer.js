import { WEAK_WORDS_CATALOG, ROLE_KEYWORD_TAXONOMY, PRESET_RESUMES } from '../data/mockData.js';

// Comprehensive technical skills dictionary for dynamic extraction
const ALL_KNOWN_SKILLS = [
  // Frontend
  'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Next.js', 'Redux', 'Redux Toolkit',
  'Tailwind CSS', 'SASS', 'Webpack', 'Vite', 'Jest', 'Cypress', 'Playwright', 'GraphQL',
  'Vue.js', 'Angular', 'Bootstrap', 'Web Performance Optimization', 'Micro-frontends',
  // Backend & Languages
  'Node.js', 'Express.js', 'Python', 'Java', 'Spring Boot', 'C++', 'C#', '.NET', 'Go', 'Golang',
  'Rust', 'PHP', 'Ruby', 'Ruby on Rails', 'Django', 'Flask', 'FastAPI', 'REST APIs', 'gRPC',
  // Databases
  'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'SQL', 'SQLite', 'DynamoDB', 'Cassandra', 'Elasticsearch',
  // Cloud & DevOps
  'Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'CI/CD', 'Git', 'Linux', 'Terraform',
  'Microservices', 'Kafka', 'Nginx', 'Prometheus', 'Grafana',
  // Data Science & AI
  'Machine Learning', 'Deep Learning', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy',
  'Data Visualization', 'NLP', 'Computer Vision', 'Tableau', 'Power BI', 'BigQuery', 'Snowflake',
  'Apache Spark', 'Airflow', 'LLM', 'LangChain', 'Vector Databases',
  // Product & Design
  'Product Strategy', 'Agile', 'Scrum', 'Jira', 'Roadmapping', 'User Research', 'A/B Testing',
  'Figma', 'Wireframing', 'Market Research', 'Design Systems', 'Web Accessibility'
];

// High-impact strong action verbs
const STRONG_ACTION_VERBS = [
  'architected', 'spearheaded', 'engineered', 'orchestrated', 'pioneered', 'implemented',
  'developed', 'designed', 'optimized', 'accelerated', 'transformed', 'delivered',
  'automated', 'built', 'scaled', 'streamlined', 'resolved', 'launched', 'championed',
  'formulated', 'established', 'mentored', 'led', 'co-authored', 'supervised'
];

/**
 * Deterministically analyzes resume content (raw extracted text or structured resume object)
 * Calculates dynamic ATS scores across 4 key criteria: Section Completeness, Keyword Density,
 * Action Impact, and Formatting/Readability.
 * 
 * @param {string|Object} resumeInput - Extracted resume text or structured resume object
 * @returns {Object} Comprehensive ATS evaluation report
 */
export function analyzeResume(resumeInput) {
  // Case 1: Structured Preset Resume
  if (typeof resumeInput === 'object' && resumeInput !== null && resumeInput.skills && Array.isArray(resumeInput.skills)) {
    return analyzeStructuredResume(resumeInput);
  }

  // Case 2: Raw Extracted Text from Uploaded File
  const rawText = typeof resumeInput === 'string' ? resumeInput.trim() : (resumeInput?.text || resumeInput?.name || '');

  // Check for insufficient / unparsable text
  const wordTokens = rawText.split(/\s+/).filter(w => w.length > 1);
  if (wordTokens.length < 25) {
    return {
      insufficientText: true,
      candidateName: 'Candidate',
      candidateTitle: 'Resume Profile',
      detectedRole: 'General Tech',
      summary: rawText || 'Insufficient text could be extracted from this document.',
      atsScore: 0,
      scoreBreakdown: {
        keywordMatch: { score: 0, max: 30, label: 'Keyword Density' },
        actionImpact: { score: 0, max: 25, label: 'Action & Impact Verbs' },
        structureFormat: { score: 0, max: 25, label: 'Structure & Sections' },
        depthRelevance: { score: 0, max: 20, label: 'Experience Depth' }
      },
      strengths: [],
      weakWords: [],
      missingKeywords: ['React', 'TypeScript', 'Node.js', 'Python', 'SQL', 'Git'],
      existingSkills: [],
      recommendedSkills: ['Core Programming', 'Data Structures', 'Cloud Fundamentals'],
      improvementSuggestions: [
        {
          id: 'err-1',
          priority: 'High',
          category: 'Text Parsing',
          title: 'Ensure resume contains readable text layers',
          description: 'The uploaded file appears to be empty, password-protected, or a scanned image with no readable text. Please upload a standard text-based PDF or DOCX file.',
          completed: false
        }
      ],
      suitableJobRoles: ['Software Engineer', 'Technical Consultant'],
      analyzedAt: new Date().toISOString()
    };
  }

  return analyzeRawResumeText(rawText);
}

/**
 * Analyzes raw extracted resume text dynamically
 */
function analyzeRawResumeText(rawText) {
  const textLower = rawText.toLowerCase();
  const wordTokens = rawText.split(/\s+/).filter(w => w.length > 1);

  // 1. Extract Candidate Name & Contact Info
  const emailMatch = rawText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const phoneMatch = rawText.match(/(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/);
  const hasLinkedIn = textLower.includes('linkedin.com') || textLower.includes('linkedin');
  const hasGitHub = textLower.includes('github.com') || textLower.includes('github');

  // Candidate Name extraction heuristic (first line or before email)
  let candidateName = 'Candidate';
  const firstLines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 2 && l.length < 45);
  if (firstLines.length > 0 && !firstLines[0].toLowerCase().includes('resume') && !firstLines[0].includes('@')) {
    candidateName = firstLines[0].replace(/[^a-zA-Z\s.]/g, '').trim() || 'Candidate';
  }

  // 2. Section Detection
  const hasEducation = /education|university|college|b\.?s|b\.?tech|bachelor|master|m\.?s|degree|diploma|gpa/i.test(rawText);
  const hasExperience = /experience|employment|work history|career history|job history|professional experience/i.test(rawText);
  const hasSkillsSection = /skills|technical skills|competencies|technologies|proficiencies|tech stack/i.test(rawText);
  const hasProjects = /projects|portfolio|personal projects|key achievements/i.test(rawText);
  const hasSummary = /summary|profile|about me|objective|professional summary/i.test(rawText);

  // Section Score (Max 25 pts)
  let sectionScore = 0;
  if (emailMatch) sectionScore += 4;
  if (phoneMatch || hasLinkedIn || hasGitHub) sectionScore += 3;
  if (hasExperience) sectionScore += 7;
  if (hasSkillsSection) sectionScore += 4;
  if (hasEducation) sectionScore += 4;
  if (hasProjects || hasSummary) sectionScore += 3;
  sectionScore = Math.min(25, Math.max(5, sectionScore));

  // 3. Dynamic Skill Extraction
  const detectedSkillsSet = new Set();
  ALL_KNOWN_SKILLS.forEach(skill => {
    // Regex word boundary matching
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'i');
    if (regex.test(rawText)) {
      detectedSkillsSet.add(skill);
    }
  });

  const existingSkills = Array.from(detectedSkillsSet);

  // 4. Role Taxonomy Classification
  let bestCategory = 'General Tech';
  let highestMatchCount = -1;

  for (const [category, tax] of Object.entries(ROLE_KEYWORD_TAXONOMY)) {
    const matchCount = tax.coreSkills.filter(s => 
      existingSkills.some(uSkill => uSkill.toLowerCase() === s.toLowerCase())
    ).length;

    if (matchCount > highestMatchCount) {
      highestMatchCount = matchCount;
      bestCategory = category;
    }
  }

  const taxonomy = ROLE_KEYWORD_TAXONOMY[bestCategory] || ROLE_KEYWORD_TAXONOMY['General Tech'];

  // Missing Keywords
  const existingSkillsLower = existingSkills.map(s => s.toLowerCase());
  const missingKeywords = taxonomy.coreSkills.filter(
    coreSkill => !existingSkillsLower.includes(coreSkill.toLowerCase())
  );

  // Recommended Skills
  const recommendedSkills = taxonomy.recommendedSkills.filter(
    recSkill => !existingSkillsLower.includes(recSkill.toLowerCase())
  );

  // Keyword Score (Max 30 pts)
  const expectedCoreCount = Math.max(4, taxonomy.coreSkills.length);
  const matchedCoreCount = taxonomy.coreSkills.filter(s => existingSkillsLower.includes(s.toLowerCase())).length;
  const keywordRatio = (matchedCoreCount + (existingSkills.length * 0.1)) / expectedCoreCount;
  const keywordScore = Math.min(30, Math.max(5, Math.round(keywordRatio * 28)));

  // 5. Weak Words & Action Verbs Detection
  const detectedWeakWords = [];
  WEAK_WORDS_CATALOG.forEach(catalogItem => {
    const regex = new RegExp(`\\b${catalogItem.weak}\\b`, 'gi');
    if (regex.test(rawText)) {
      detectedWeakWords.push({
        id: `weak-${catalogItem.weak.replace(/\s+/g, '-')}`,
        weak: catalogItem.weak,
        replacements: catalogItem.replacements,
        explanation: catalogItem.explanation,
        contextSample: getSnippetWithWord(rawText, catalogItem.weak)
      });
    }
  });

  // Count strong action verbs
  let strongVerbsFound = 0;
  STRONG_ACTION_VERBS.forEach(verb => {
    const regex = new RegExp(`\\b${verb}\\b`, 'i');
    if (regex.test(textLower)) strongVerbsFound++;
  });

  // Quantified Metrics (% numbers, currency, scales)
  const metricMatches = rawText.match(/(\d+%\s*|\$\s*\d+|\b\d+\+\s*|\b\d+M\b|\b\d+k\b|reduced\s+by|increased\s+by|improved\s+by)/gi) || [];
  const quantifiedMetricsCount = metricMatches.length;

  // Action Impact Score (Max 25 pts)
  let actionScore = 10 + (strongVerbsFound * 1.5) + (quantifiedMetricsCount * 2) - (detectedWeakWords.length * 2);
  actionScore = Math.min(25, Math.max(6, Math.round(actionScore)));

  // 6. Formatting, Length & Readability (Max 20 pts)
  const wordCount = wordTokens.length;
  let formattingScore = 12; // base
  if (wordCount >= 250 && wordCount <= 950) {
    formattingScore += 5; // ideal 1-2 page length
  } else if (wordCount > 100 && wordCount < 250) {
    formattingScore += 2; // slightly brief
  } else if (wordCount > 1200) {
    formattingScore += 1; // overly lengthy
  }

  if (emailMatch && (phoneMatch || hasLinkedIn)) formattingScore += 3;
  formattingScore = Math.min(20, Math.max(5, formattingScore));

  // 7. Total Normalized ATS Score (0 to 100)
  const totalAtsScore = Math.min(98, Math.max(15, sectionScore + keywordScore + actionScore + formattingScore));

  // 8. Strengths
  const strengths = [];
  if (existingSkills.length >= 6) {
    strengths.push({
      title: 'Strong Technical Stack Coverage',
      description: `Detected ${existingSkills.length} relevant industry skills including ${existingSkills.slice(0, 4).join(', ')}.`
    });
  }
  if (quantifiedMetricsCount >= 2) {
    strengths.push({
      title: 'Quantified Metric Achievements',
      description: `Includes ${quantifiedMetricsCount} quantified impact indicators (e.g. percentages, scale improvements) which ATS engines score favorably.`
    });
  }
  if (hasEducation && hasExperience) {
    strengths.push({
      title: 'Standard ATS Section Architecture',
      description: 'Clear chronological structure with standard parseable Experience, Education, and Skills headers.'
    });
  }
  if (strongVerbsFound >= 3) {
    strengths.push({
      title: 'Proactive Action Verbs',
      description: 'Contains assertive engineering action verbs demonstrating individual technical ownership.'
    });
  }
  if (strengths.length === 0) {
    strengths.push({
      title: 'Baseline Document Parsed',
      description: 'Content successfully processed through ATS normalization filters.'
    });
  }

  // 9. Improvement Suggestions
  const improvementSuggestions = [];
  if (detectedWeakWords.length > 0) {
    improvementSuggestions.push({
      id: 'sugg-weak-verbs',
      priority: 'High',
      category: 'Impact & Verbs',
      title: 'Replace passive verbs with high-impact action verbs',
      description: `Found ${detectedWeakWords.length} passive phrases like "${detectedWeakWords.map(w => w.weak).slice(0, 2).join('", "')}". Replace with decisive verbs like "${detectedWeakWords[0]?.replacements[0] || 'Spearheaded'}".`,
      completed: false
    });
  }

  if (missingKeywords.length > 0) {
    improvementSuggestions.push({
      id: 'sugg-keywords',
      priority: 'High',
      category: 'Keywords',
      title: `Integrate ${missingKeywords.slice(0, 2).join(' & ')} into your skill matrix`,
      description: `Recruiters and ATS scanners for ${bestCategory} prioritize ${missingKeywords.slice(0, 3).join(', ')}. Adding verified proficiencies will raise your interview pass rate.`,
      completed: false
    });
  }

  if (quantifiedMetricsCount < 2) {
    improvementSuggestions.push({
      id: 'sugg-metrics',
      priority: 'Medium',
      category: 'Metrics',
      title: 'Quantify bullet points with XYZ format',
      description: 'Frame achievements as "Accomplished [X] as measured by [Y], by doing [Z]" to clearly demonstrate measurable business value.',
      completed: false
    });
  }

  if (!hasEducation || !hasExperience) {
    improvementSuggestions.push({
      id: 'sugg-sections',
      priority: 'High',
      category: 'Structure',
      title: 'Ensure standard Experience & Education sections',
      description: 'ATS parsers look for explicit headers like "Experience", "Education", and "Skills" to categorize your profile.',
      completed: false
    });
  }

  if (improvementSuggestions.length < 3) {
    improvementSuggestions.push({
      id: 'sugg-format',
      priority: 'Low',
      category: 'Formatting',
      title: 'Maintain clean single-column layout',
      description: 'Avoid multi-column tables, text boxes, or non-standard graphical bullets that can cause character misalignment in legacy ATS software.',
      completed: true
    });
  }

  return {
    candidateName,
    candidateTitle: `${bestCategory} Specialist`,
    detectedRole: bestCategory,
    summary: rawText.substring(0, 260) + (rawText.length > 260 ? '...' : ''),
    atsScore: totalAtsScore,
    scoreBreakdown: {
      keywordMatch: { score: keywordScore, max: 30, label: 'Keyword Density' },
      actionImpact: { score: actionScore, max: 25, label: 'Action & Impact Verbs' },
      structureFormat: { score: sectionScore, max: 25, label: 'Structure & Sections' },
      depthRelevance: { score: formattingScore, max: 20, label: 'Formatting & Length' }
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
 * Analyzes structured preset resumes deterministically
 */
function analyzeStructuredResume(resume) {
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
  const existingSkills = [...new Set(resume.skills || [])];
  const existingSkillsLower = existingSkills.map(s => s.toLowerCase());

  const missingKeywords = taxonomy.coreSkills.filter(
    coreSkill => !existingSkillsLower.includes(coreSkill.toLowerCase())
  );

  const recommendedSkills = taxonomy.recommendedSkills.filter(
    recSkill => !existingSkillsLower.includes(recSkill.toLowerCase())
  );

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

  // Structured calculations
  const keywordRatio = Math.min(1, existingSkills.length / Math.max(1, taxonomy.coreSkills.length));
  const keywordScore = Math.round(keywordRatio * 28);
  const impactScore = Math.max(14, 25 - (detectedWeakWords.length * 2));
  const structureScore = resume.education ? 23 : 18;
  const depthScore = Math.min(20, 10 + (strengths.length * 3));

  const totalAtsScore = Math.min(98, Math.max(45, keywordScore + impactScore + structureScore + depthScore));

  const improvementSuggestions = [
    {
      id: 'sugg-1',
      priority: 'High',
      category: 'Impact & Verbs',
      title: 'Replace passive verbs with high-impact action verbs',
      description: `Found ${detectedWeakWords.length} passive phrases like "${detectedWeakWords.map(w => w.weak).slice(0, 2).join('", "')}". Use decisive verbs like "${detectedWeakWords[0]?.replacements[0] || 'Spearheaded'}".`,
      completed: false
    },
    {
      id: 'sugg-2',
      priority: 'High',
      category: 'Keywords',
      title: `Integrate ${missingKeywords.slice(0, 2).join(' & ')} into your skill matrix`,
      description: `ATS filters for ${detectedCategory} specifically look for ${missingKeywords.slice(0, 3).join(', ')}.`,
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
