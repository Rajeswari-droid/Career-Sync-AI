import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Briefcase, Search, Filter, Sparkles, MapPin, SlidersHorizontal, 
  Bookmark, CheckCircle2, AlertCircle, RefreshCw, ArrowUpDown, ChevronDown,
  Layers, Globe, Check
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import { jobService } from '../services/jobService';
import JobCard from '../components/JobCard';

export default function RecommendedJobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const { analysisResult, userSkills, savedJobs } = useResume();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedRoleCategory, setSelectedRoleCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedSource, setSelectedSource] = useState('all');
  const [minMatch, setMinMatch] = useState(0); // default to 0 so all jobs show in ranked order
  const [onlySaved, setOnlySaved] = useState(false);

  const roleCategories = [
    { id: 'all', label: 'All Openings' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'python', label: 'Python' },
    { id: 'java', label: 'Java' },
    { id: 'data-ai', label: 'Data & AI' },
    { id: 'qa', label: 'QA & Testing' },
    { id: 'devops', label: 'DevOps' }
  ];

  // Fetch & rank jobs
  useEffect(() => {
    let isMounted = true;
    async function loadJobs() {
      setLoading(true);
      const results = await jobService.getRecommendedJobs(userSkills, {
        searchQuery,
        roleCategory: selectedRoleCategory,
        location: selectedLocation,
        source: selectedSource,
        minMatch
      });

      if (!isMounted) return;

      let filtered = results;
      if (onlySaved) {
        filtered = filtered.filter(j => savedJobs.includes(j.id));
      }

      setJobs(filtered);
      setLoading(false);
    }

    loadJobs();
    return () => { isMounted = false; };
  }, [userSkills, searchQuery, selectedRoleCategory, selectedLocation, selectedSource, minMatch, onlySaved, savedJobs]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchParams(searchQuery ? { search: searchQuery } : {});
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedRoleCategory('all');
    setSelectedLocation('all');
    setSelectedSource('all');
    setMinMatch(0);
    setOnlySaved(false);
    setSearchParams({});
  };

  const strongMatchesCount = jobs.filter(j => j.matchPercentage >= 70).length;

  return (
    <div className="page-wrapper container">
      {/* Page Header */}
      <div className="jobs-header-section">
        <div className="jobs-header-left">
          <span className="badge badge-emerald mb-2">
            <Sparkles size={14} /> AI Skill-Match Engine Active
          </span>
          <h1 className="section-title">
            <Briefcase className="text-indigo" size={28} />
            Recommended Jobs
          </h1>
          <p className="section-desc">
            Showing <strong>{jobs.length} tailored opportunities</strong> ranked by overlapping skill math against your {userSkills.length} extracted competencies.
          </p>
        </div>

        {/* Active Candidate Profile Banner */}
        <div className="active-profile-card glass-card">
          <span className="profile-active-label">Active Candidate Profile:</span>
          <span className="profile-active-name">
            {analysisResult?.candidateName || 'Active Resume'} ({analysisResult?.detectedRole || 'Software Profile'})
          </span>
          <div className="profile-active-meta">
            <span className="badge badge-indigo">{userSkills.length} Verified Skills</span>
            <span className="badge badge-emerald">{strongMatchesCount} Strong Matches (70%+)</span>
          </div>
        </div>
      </div>

      {/* Quick Role Category Chips */}
      <div className="role-categories-bar">
        {roleCategories.map(cat => (
          <button
            key={cat.id}
            type="button"
            className={`role-cat-chip ${selectedRoleCategory === cat.id ? 'active' : ''}`}
            onClick={() => setSelectedRoleCategory(cat.id)}
          >
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Search & Filter Controls */}
      <div className="filter-controls-card glass-card">
        {/* Search Input Row */}
        <form onSubmit={handleSearchSubmit} className="search-form-row">
          <div className="search-input-wrap">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search by job title (e.g. Python, Frontend, Java), company, or skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button 
                type="button" 
                className="search-clear-btn" 
                onClick={() => { setSearchQuery(''); setSearchParams({}); }}
              >
                ✕
              </button>
            )}
          </div>

          <button type="submit" className="btn btn-primary">
            <span>Search</span>
          </button>
        </form>

        {/* Filter Dropdowns Row */}
        <div className="filter-dropdowns-row">
          {/* Match Score Filter */}
          <div className="filter-group">
            <label className="filter-label">Match Quality Filter</label>
            <select 
              value={minMatch} 
              onChange={(e) => setMinMatch(Number(e.target.value))}
              className="filter-select"
            >
              <option value="0">All Match Tiers (Show All)</option>
              <option value="80">Top Match (80%+)</option>
              <option value="65">Great Fit (65%+)</option>
              <option value="50">Potential Fit (50%+)</option>
            </select>
          </div>

          {/* Location Filter */}
          <div className="filter-group">
            <label className="filter-label">Location / Work Mode</label>
            <select 
              value={selectedLocation} 
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Locations</option>
              <option value="remote">Remote Only</option>
              <option value="San Francisco">San Francisco, CA</option>
              <option value="New York">New York, NY</option>
              <option value="Austin">Austin, TX</option>
              <option value="Seattle">Seattle, WA</option>
              <option value="Boston">Boston, MA</option>
              <option value="Chicago">Chicago, IL</option>
            </select>
          </div>

          {/* Source Filter */}
          <div className="filter-group">
            <label className="filter-label">Job Source Portal</label>
            <select 
              value={selectedSource} 
              onChange={(e) => setSelectedSource(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Verified Portals</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Indeed">Indeed</option>
              <option value="Wellfound">Wellfound</option>
            </select>
          </div>

          {/* Bookmarked Jobs Toggle */}
          <div className="filter-group filter-toggle-group">
            <label className="filter-label">Bookmarks</label>
            <button 
              type="button" 
              className={`filter-toggle-btn ${onlySaved ? 'active' : ''}`}
              onClick={() => setOnlySaved(!onlySaved)}
            >
              <Bookmark size={14} fill={onlySaved ? 'currentColor' : 'none'} />
              <span>Saved ({savedJobs.length})</span>
            </button>
          </div>

          {/* Reset Filters */}
          <button 
            type="button" 
            className="filter-reset-btn"
            onClick={handleResetFilters}
            title="Reset all filters"
          >
            <RefreshCw size={14} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Results Header Count & Sort Indicator */}
      <div className="results-count-bar">
        <span className="results-text">
          Showing <strong>{jobs.length}</strong> matching positions (Ranked by Skill Match %)
        </span>
        <div className="results-sort-wrap">
          <Globe size={14} className="text-emerald" />
          <span className="text-xs text-secondary">All "Apply" buttons direct to live search destinations</span>
        </div>
      </div>

      {/* Job Cards Grid */}
      {loading ? (
        <div className="jobs-loading-wrap glass-card">
          <div className="spinner-indigo"></div>
          <p className="text-secondary text-sm">Computing skill match intersections across open positions...</p>
        </div>
      ) : jobs.length > 0 ? (
        <div className="jobs-grid">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="no-jobs-card glass-card text-center">
          <AlertCircle size={40} className="text-amber mx-auto mb-3" />
          <h3 className="text-white text-xl font-bold mb-2">No Jobs Match Your Current Filters</h3>
          <p className="text-secondary mb-4">
            Try switching role category tabs, clearing search keywords, or resetting your filter criteria.
          </p>
          <button onClick={handleResetFilters} className="btn btn-primary">
            <span>Show All 16+ Jobs</span>
          </button>
        </div>
      )}

      <style>{`
        .jobs-header-section {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .active-profile-card {
          padding: 1rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          min-width: 260px;
        }

        .profile-active-label {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
        }

        .profile-active-name {
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 0.25rem;
        }

        .profile-active-meta {
          display: flex;
          gap: 0.4rem;
          flex-wrap: wrap;
        }

        .role-categories-bar {
          display: flex;
          gap: 0.5rem;
          overflow-x: auto;
          padding-bottom: 0.75rem;
          margin-bottom: 1.25rem;
        }

        .role-cat-chip {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          color: var(--text-secondary);
          padding: 0.45rem 0.9rem;
          border-radius: var(--radius-full);
          font-size: 0.825rem;
          font-weight: 500;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s ease;
        }

        .role-cat-chip:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.2);
        }

        .role-cat-chip.active {
          background: rgba(99, 102, 241, 0.18);
          border-color: var(--accent-indigo);
          color: #ffffff;
          box-shadow: 0 0 12px rgba(99, 102, 241, 0.3);
        }

        .filter-controls-card {
          padding: 1.5rem;
          margin-bottom: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .search-form-row {
          display: flex;
          gap: 0.75rem;
        }

        .search-input-wrap {
          position: relative;
          flex: 1;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 1rem;
          color: var(--text-muted);
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 0.75rem 1rem 0.75rem 2.75rem;
          color: #ffffff;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.2s ease;
        }

        .search-input:focus {
          border-color: var(--accent-indigo);
          box-shadow: 0 0 10px rgba(99, 102, 241, 0.25);
        }

        .search-clear-btn {
          position: absolute;
          right: 0.75rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 0.9rem;
        }

        .filter-dropdowns-row {
          display: flex;
          align-items: flex-end;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          flex: 1;
          min-width: 140px;
        }

        .filter-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .filter-select {
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid var(--border-subtle);
          color: #ffffff;
          padding: 0.55rem 0.75rem;
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          outline: none;
          cursor: pointer;
        }

        .filter-select:focus {
          border-color: var(--accent-indigo);
        }

        .filter-toggle-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid var(--border-subtle);
          color: var(--text-secondary);
          padding: 0.55rem 0.85rem;
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          height: 38px;
        }

        .filter-toggle-btn.active {
          background: rgba(139, 92, 246, 0.15);
          color: #c084fc;
          border-color: rgba(139, 92, 246, 0.4);
        }

        .filter-reset-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-size: 0.825rem;
          padding: 0.55rem 0.75rem;
          cursor: pointer;
          transition: color 0.2s ease;
          height: 38px;
        }

        .filter-reset-btn:hover {
          color: var(--text-primary);
        }

        .results-count-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          padding: 0 0.5rem;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .results-text {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .results-sort-wrap {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .jobs-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .jobs-loading-wrap {
          padding: 4rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .spinner-indigo {
          width: 36px;
          height: 36px;
          border: 3px solid rgba(99, 102, 241, 0.2);
          border-top-color: var(--accent-indigo);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .no-jobs-card {
          padding: 3.5rem 2rem;
        }

        @media (max-width: 900px) {
          .jobs-grid {
            grid-template-columns: 1fr;
          }
          .filter-dropdowns-row {
            flex-direction: column;
            align-items: stretch;
          }
        }
      `}</style>
    </div>
  );
}
