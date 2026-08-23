import { MOCK_JOBS } from '../data/mockJobs.js';
import { rankJobsForCandidate } from './jobMatcher.js';

/**
 * Service layer to fetch and filter jobs dynamically matched to candidate's skills.
 * Clean architecture ready to swap mock data for a real backend / job API integration.
 */
export const jobService = {
  /**
   * Retrieves all jobs ranked by match score with optional search & filter criteria.
   */
  async getRecommendedJobs(userSkills = [], options = {}) {
    const {
      searchQuery = '',
      location = 'all',
      source = 'all',
      minMatch = 0,
      roleCategory = 'all',
      experienceLevel = 'all'
    } = options;

    // Simulate slight async response time
    await new Promise(resolve => setTimeout(resolve, 80));

    // 1. Rank all jobs deterministically against candidate skills
    let ranked = rankJobsForCandidate(userSkills, MOCK_JOBS);

    // 2. Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      ranked = ranked.filter(job => 
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.requiredSkills.some(s => s.toLowerCase().includes(q)) ||
        (job.preferredSkills && job.preferredSkills.some(s => s.toLowerCase().includes(q))) ||
        job.description.toLowerCase().includes(q)
      );
    }

    // 3. Role Category Filter
    if (roleCategory !== 'all') {
      ranked = ranked.filter(job => {
        const title = job.title.toLowerCase();
        const skills = (job.requiredSkills || []).map(s => s.toLowerCase());

        switch (roleCategory) {
          case 'frontend':
            return title.includes('frontend') || title.includes('ui/ux') || skills.includes('react');
          case 'backend':
            return title.includes('backend') || title.includes('node') || title.includes('spring') || title.includes('fastapi');
          case 'fullstack':
            return title.includes('full stack') || title.includes('fullstack');
          case 'python':
            return title.includes('python') || skills.includes('python');
          case 'java':
            return title.includes('java') || skills.includes('java') || skills.includes('spring boot');
          case 'data-ai':
            return title.includes('data') || title.includes('ai') || title.includes('ml') || title.includes('machine learning');
          case 'qa':
            return title.includes('qa') || title.includes('test') || title.includes('automation');
          case 'devops':
            return title.includes('devops') || title.includes('cloud') || skills.includes('kubernetes') || skills.includes('aws');
          default:
            return true;
        }
      });
    }

    // 4. Location Filter
    if (location !== 'all') {
      if (location === 'remote') {
        ranked = ranked.filter(job => job.location.toLowerCase().includes('remote'));
      } else {
        ranked = ranked.filter(job => job.location.toLowerCase().includes(location.toLowerCase()));
      }
    }

    // 5. Source Filter
    if (source !== 'all') {
      ranked = ranked.filter(job => job.source.toLowerCase() === source.toLowerCase());
    }

    // 6. Experience Level Filter
    if (experienceLevel !== 'all') {
      ranked = ranked.filter(job => job.experienceLevel.toLowerCase().includes(experienceLevel.toLowerCase()));
    }

    // 7. Minimum Match Filter
    if (minMatch > 0) {
      ranked = ranked.filter(job => job.matchPercentage >= minMatch);
    }

    return ranked;
  },

  /**
   * Get single job by ID with candidate match computation
   */
  async getJobById(jobId, userSkills = []) {
    const job = MOCK_JOBS.find(j => j.id === jobId);
    if (!job) return null;
    const ranked = rankJobsForCandidate(userSkills, [job]);
    return ranked[0];
  },

  /**
   * Extract filter options present in dataset
   */
  getFilterOptions() {
    const locations = Array.from(new Set(MOCK_JOBS.map(j => j.location.split('(')[0].trim())));
    const sources = Array.from(new Set(MOCK_JOBS.map(j => j.source)));
    const levels = Array.from(new Set(MOCK_JOBS.map(j => j.experienceLevel)));

    return {
      locations,
      sources,
      levels
    };
  }
};
