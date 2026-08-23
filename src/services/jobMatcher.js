/**
 * Normalizes skills for robust, case-insensitive comparison and alias resolution
 */
const normalize = (skill) => {
  if (!skill) return '';
  let s = skill.trim().toLowerCase();
  
  // Common aliases
  if (s === 'react.js' || s === 'reactjs') return 'react';
  if (s === 'node' || s === 'nodejs' || s === 'node.js') return 'node.js';
  if (s === 'express' || s === 'expressjs') return 'express.js';
  if (s === 'ts') return 'typescript';
  if (s === 'js') return 'javascript';
  if (s === 'postgres') return 'postgresql';
  if (s === 'vue' || s === 'vue.js') return 'vue';
  
  return s;
};

/**
 * Calculates deterministic match percentage and skill intersection between
 * candidate skills and a job's requirements.
 * 
 * @param {string[]} userSkills - Array of candidate skills
 * @param {Object} job - Job object containing requiredSkills and preferredSkills
 * @returns {Object} Deterministic match calculations and tier metadata
 */
export function calculateJobMatch(userSkills = [], job) {
  if (!job) {
    return {
      matchPercentage: 0,
      matchingSkills: [],
      missingSkills: [],
      matchTier: 'Unknown',
      tierColor: 'rose',
      badgeLabel: 'No Data'
    };
  }

  const normalizedUserSkills = (userSkills || []).map(normalize);
  const userSkillSet = new Set(normalizedUserSkills);

  const requiredSkills = job.requiredSkills || [];
  const preferredSkills = job.preferredSkills || [];

  const isSkillMatched = (skillName) => {
    const norm = normalize(skillName);
    if (userSkillSet.has(norm)) return true;
    return normalizedUserSkills.some(uSkill => 
      (uSkill.length > 2 && norm.includes(uSkill)) || (norm.length > 2 && uSkill.includes(norm))
    );
  };

  // 1. Matching vs Missing Required Skills
  const matchingRequired = [];
  const missingRequired = [];

  requiredSkills.forEach(reqSkill => {
    if (isSkillMatched(reqSkill)) {
      matchingRequired.push(reqSkill);
    } else {
      missingRequired.push(reqSkill);
    }
  });

  // 2. Matching Preferred Skills
  const matchingPreferred = [];
  preferredSkills.forEach(prefSkill => {
    if (isSkillMatched(prefSkill)) {
      matchingPreferred.push(prefSkill);
    }
  });

  // 3. Mathematical Formula for Match %
  const totalReq = Math.max(1, requiredSkills.length);
  const totalPref = Math.max(1, preferredSkills.length);

  const reqScoreRatio = matchingRequired.length / totalReq;
  const prefScoreRatio = matchingPreferred.length / totalPref;

  let computedMatch = 0;
  if (preferredSkills.length > 0) {
    // 80% weight for mandatory required skills, 20% bonus for preferred skills
    computedMatch = Math.round((reqScoreRatio * 80) + (prefScoreRatio * 20));
  } else {
    computedMatch = Math.round(reqScoreRatio * 100);
  }

  const finalPercentage = Math.min(100, Math.max(0, computedMatch));

  // Determine Match Tier
  let matchTier = 'Upskill Match';
  let tierColor = 'cyan';
  let badgeLabel = 'Upskill Opportunity';

  if (finalPercentage >= 85) {
    matchTier = 'Exceptional Match';
    tierColor = 'emerald';
    badgeLabel = 'Top Match';
  } else if (finalPercentage >= 70) {
    matchTier = 'Strong Match';
    tierColor = 'indigo';
    badgeLabel = 'Great Fit';
  } else if (finalPercentage >= 50) {
    matchTier = 'Moderate Match';
    tierColor = 'amber';
    badgeLabel = 'Potential Fit';
  }

  const allMatchingSkills = Array.from(new Set([...matchingRequired, ...matchingPreferred]));

  return {
    jobId: job.id,
    matchPercentage: finalPercentage,
    matchingSkills: allMatchingSkills,
    missingSkills: missingRequired,
    matchingRequiredCount: matchingRequired.length,
    totalRequiredCount: requiredSkills.length,
    matchTier,
    tierColor,
    badgeLabel
  };
}

/**
 * Ranks jobs in descending order of calculated match percentage
 */
export function rankJobsForCandidate(userSkills = [], jobs = []) {
  return jobs.map(job => {
    const matchData = calculateJobMatch(userSkills, job);
    return {
      ...job,
      ...matchData
    };
  }).sort((a, b) => b.matchPercentage - a.matchPercentage);
}
