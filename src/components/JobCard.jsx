import React, { useState } from 'react';
import { 
  Building2, MapPin, DollarSign, ExternalLink, Bookmark, CheckCircle2, 
  AlertCircle, Sparkles, Clock, Layers, ArrowUpRight, Share2, X, Globe
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';

export default function JobCard({ job }) {
  const { savedJobs, toggleSaveJob } = useResume();
  const isSaved = savedJobs.includes(job.id);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const matchPercentage = job.matchPercentage ?? 50;
  const matchingSkills = job.matchingSkills || [];
  const missingSkills = job.missingSkills || [];

  // Match badge styling
  let matchBadgeColor = 'badge-emerald';
  if (matchPercentage < 50) {
    matchBadgeColor = 'badge-cyan';
  } else if (matchPercentage < 70) {
    matchBadgeColor = 'badge-amber';
  } else if (matchPercentage < 85) {
    matchBadgeColor = 'badge-indigo';
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(job.applyUrl || window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="job-card glass-card glass-card-interactive">
        {/* Top Meta Bar */}
        <div className="job-card-top">
          <div className="job-card-company-info">
            <div 
              className="company-avatar" 
              style={{ backgroundColor: job.companyColor || '#6366f1' }}
            >
              {job.company.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h3 className="job-title">{job.title}</h3>
              <div className="company-sub-row">
                <span className="company-name">{job.company}</span>
                <span className="job-source-pill">
                  <Globe size={11} className="inline-mr" />
                  {job.source}
                </span>
                {job.featured && <span className="badge badge-cyan">Featured</span>}
              </div>
            </div>
          </div>

          {/* Dynamic Match Score Pill */}
          <div className="job-card-match-badge-wrap">
            <div className={`job-match-radial-pill ${job.tierColor || 'indigo'}`}>
              <Sparkles size={13} />
              <span className="match-pct-text">{matchPercentage}%</span>
              <span className="match-label-text">{job.badgeLabel || 'Match'}</span>
            </div>
          </div>
        </div>

        {/* Details Row: Location, Salary, Level, Time */}
        <div className="job-meta-grid">
          <div className="job-meta-item">
            <MapPin size={14} className="meta-icon" />
            <span>{job.location}</span>
          </div>
          <div className="job-meta-item">
            <DollarSign size={14} className="meta-icon" />
            <span>{job.salary}</span>
          </div>
          <div className="job-meta-item">
            <Layers size={14} className="meta-icon" />
            <span>{job.experienceLevel || 'Mid-Level'}</span>
          </div>
          <div className="job-meta-item">
            <Clock size={14} className="meta-icon" />
            <span>{job.postedTime || 'Recent'}</span>
          </div>
        </div>

        {/* Short Description */}
        <p className="job-description-text">{job.description}</p>

        {/* Skills Analysis Section */}
        <div className="job-skills-breakdown">
          {/* Matched Skills (Green) */}
          <div className="skills-group">
            <div className="skills-group-header">
              <CheckCircle2 size={14} className="text-emerald" />
              <span className="skills-group-title">
                Matching Skills ({matchingSkills.length})
              </span>
            </div>
            <div className="skills-tag-wrap">
              {matchingSkills.length > 0 ? (
                matchingSkills.slice(0, 5).map(skill => (
                  <span key={skill} className="skill-tag matched">
                    ✓ {skill}
                  </span>
                ))
              ) : (
                <span className="no-skills-muted">No direct skill overlap detected</span>
              )}
              {matchingSkills.length > 5 && (
                <span className="skill-tag matched">+{matchingSkills.length - 5} more</span>
              )}
            </div>
          </div>

          {/* Missing Skills (Amber/Red) */}
          {missingSkills.length > 0 && (
            <div className="skills-group">
              <div className="skills-group-header">
                <AlertCircle size={14} className="text-amber" />
                <span className="skills-group-title">
                  Missing Skills ({missingSkills.length})
                </span>
              </div>
              <div className="skills-tag-wrap">
                {missingSkills.slice(0, 4).map(skill => (
                  <span key={skill} className="skill-tag missing">
                    + {skill}
                  </span>
                ))}
                {missingSkills.length > 4 && (
                  <span className="skill-tag missing">+{missingSkills.length - 4} more</span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Card Footer Actions */}
        <div className="job-card-actions">
          <button 
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setShowDetailsModal(true)}
          >
            <span>View Full Details</span>
          </button>

          <div className="action-buttons-right">
            <button 
              type="button"
              className={`btn btn-secondary btn-icon ${isSaved ? 'saved-active' : ''}`}
              onClick={() => toggleSaveJob(job.id)}
              title={isSaved ? "Saved to Bookmarks" : "Save Job"}
              aria-label="Save Job"
            >
              <Bookmark size={16} fill={isSaved ? '#8b5cf6' : 'none'} color={isSaved ? '#8b5cf6' : 'currentColor'} />
            </button>

            {/* Direct External Application Link in New Tab */}
            <a 
              href={job.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm apply-external-btn"
              title={`Opens live search on ${job.source} in a new tab`}
            >
              <span>Apply on {job.source}</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Modal for Job Details & External Application Verification */}
      {showDetailsModal && (
        <div className="modal-overlay" onClick={() => setShowDetailsModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-header-left">
                <div 
                  className="company-avatar" 
                  style={{ backgroundColor: job.companyColor || '#6366f1' }}
                >
                  {job.company.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h2 className="modal-job-title">{job.title}</h2>
                  <p className="modal-company-name">{job.company} &bull; {job.location}</p>
                </div>
              </div>
              <button 
                type="button"
                className="modal-close-btn"
                onClick={() => setShowDetailsModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-body-scroll">
              <div className="modal-match-summary glass-card">
                <div className="modal-match-score-row">
                  <span className="modal-match-label">Resume Match Score:</span>
                  <span className={`badge ${matchBadgeColor}`} style={{ fontSize: '0.85rem', padding: '0.35rem 0.75rem' }}>
                    {matchPercentage}% &bull; {job.matchTier || 'Match'}
                  </span>
                </div>
                <p className="modal-match-sub">
                  Calculated deterministically from {matchingSkills.length} overlapping technical competencies in your active resume.
                </p>
              </div>

              <div className="modal-section">
                <h4>Job Overview</h4>
                <p className="modal-desc">{job.description}</p>
              </div>

              <div className="modal-section">
                <h4>Compensation & Details</h4>
                <div className="modal-meta-chips">
                  <span className="modal-chip">💰 {job.salary}</span>
                  <span className="modal-chip">📍 {job.location}</span>
                  <span className="modal-chip">💼 {job.type}</span>
                  <span className="modal-chip">🌐 Verified Source: {job.source}</span>
                </div>
              </div>

              <div className="modal-section">
                <h4>Required Competencies ({job.requiredSkills.length})</h4>
                <div className="skills-tag-wrap mt-2">
                  {job.requiredSkills.map(skill => {
                    const isMatched = matchingSkills.includes(skill);
                    return (
                      <span key={skill} className={`skill-tag ${isMatched ? 'matched' : 'missing'}`}>
                        {isMatched ? '✓ ' : '✕ '} {skill}
                      </span>
                    );
                  })}
                </div>
              </div>

              {job.preferredSkills && job.preferredSkills.length > 0 && (
                <div className="modal-section">
                  <h4>Preferred / Bonus Skills ({job.preferredSkills.length})</h4>
                  <div className="skills-tag-wrap mt-2">
                    {job.preferredSkills.map(skill => {
                      const isMatched = matchingSkills.includes(skill);
                      return (
                        <span key={skill} className={`skill-tag ${isMatched ? 'matched' : 'recommended'}`}>
                          {isMatched ? '✓ ' : '+ '} {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="modal-tips-box">
                <h5>💡 External Application Destination:</h5>
                <p>
                  Clicking below opens live search results for <strong>"{job.title}"</strong> on <strong>{job.source}</strong> in a new browser tab.
                </p>
              </div>
            </div>

            <div className="modal-footer">
              <button 
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleCopyLink}
              >
                <Share2 size={14} />
                <span>{copied ? 'Link Copied!' : 'Share Destination'}</span>
              </button>

              <a 
                href={job.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>Proceed to {job.source} Application ↗</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .job-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          position: relative;
        }

        .job-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
        }

        .job-card-company-info {
          display: flex;
          align-items: center;
          gap: 0.9rem;
        }

        .company-avatar {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.95rem;
          color: #ffffff;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
          flex-shrink: 0;
        }

        .job-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.25;
        }

        .company-sub-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 0.25rem;
          flex-wrap: wrap;
        }

        .company-name {
          font-size: 0.875rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .job-source-pill {
          font-size: 0.725rem;
          color: var(--text-muted);
          background: rgba(255, 255, 255, 0.05);
          padding: 0.1rem 0.45rem;
          border-radius: var(--radius-sm);
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
        }

        .inline-mr {
          margin-right: 2px;
        }

        .job-card-match-badge-wrap {
          flex-shrink: 0;
        }

        .job-match-radial-pill {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-full);
          font-weight: 700;
        }

        .job-match-radial-pill.emerald {
          background: rgba(16, 185, 129, 0.15);
          color: #6ee7b7;
          border: 1px solid rgba(16, 185, 129, 0.4);
          box-shadow: 0 0 15px rgba(16, 185, 129, 0.2);
        }

        .job-match-radial-pill.indigo {
          background: rgba(99, 102, 241, 0.15);
          color: #c7d2fe;
          border: 1px solid rgba(99, 102, 241, 0.4);
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.2);
        }

        .job-match-radial-pill.amber {
          background: rgba(245, 158, 11, 0.15);
          color: #fde68a;
          border: 1px solid rgba(245, 158, 11, 0.4);
        }

        .job-match-radial-pill.cyan {
          background: rgba(6, 182, 212, 0.15);
          color: #67e8f9;
          border: 1px solid rgba(6, 182, 212, 0.4);
        }

        .job-match-radial-pill.rose {
          background: rgba(239, 68, 68, 0.15);
          color: #fca5a5;
          border: 1px solid rgba(239, 68, 68, 0.4);
        }

        .match-pct-text {
          font-family: var(--font-heading);
          font-size: 1rem;
        }

        .match-label-text {
          font-size: 0.7rem;
          text-transform: uppercase;
          opacity: 0.9;
        }

        .job-meta-grid {
          display: flex;
          gap: 1.25rem;
          flex-wrap: wrap;
          font-size: 0.825rem;
          color: var(--text-secondary);
        }

        .job-meta-item {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .meta-icon {
          color: var(--accent-indigo-light);
        }

        .job-description-text {
          font-size: 0.885rem;
          line-height: 1.55;
          color: #94a3b8;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .job-skills-breakdown {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          background: rgba(0, 0, 0, 0.2);
          padding: 1rem;
          border-radius: var(--radius-md);
          border: 1px solid rgba(255, 255, 255, 0.04);
        }

        .skills-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .skills-group-header {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.775rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .skills-tag-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .no-skills-muted {
          font-size: 0.775rem;
          color: var(--text-muted);
          font-style: italic;
        }

        .job-card-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 0.25rem;
          padding-top: 0.85rem;
          border-top: 1px solid var(--border-subtle);
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .action-buttons-right {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .apply-external-btn {
          white-space: nowrap;
        }

        .saved-active {
          border-color: var(--accent-violet) !important;
          background: rgba(139, 92, 246, 0.15) !important;
        }

        /* Modal Styles */
        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-subtle);
        }

        .modal-header-left {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .modal-job-title {
          font-size: 1.25rem;
          color: #ffffff;
        }

        .modal-company-name {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .modal-close-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.4rem;
          border-radius: var(--radius-sm);
        }

        .modal-close-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.08);
        }

        .modal-body-scroll {
          max-height: 60vh;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          padding-right: 0.5rem;
        }

        .modal-match-summary {
          padding: 1rem;
          border-radius: var(--radius-md);
        }

        .modal-match-score-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .modal-match-label {
          font-weight: 600;
          color: var(--text-primary);
          font-size: 0.9rem;
        }

        .modal-match-sub {
          font-size: 0.8rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .modal-section h4 {
          font-size: 0.95rem;
          color: #ffffff;
          margin-bottom: 0.4rem;
        }

        .modal-desc {
          font-size: 0.875rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .modal-meta-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .modal-chip {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-md);
          font-size: 0.8rem;
          color: var(--text-primary);
        }

        .modal-tips-box {
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.3);
          border-radius: var(--radius-md);
          padding: 0.9rem;
        }

        .modal-tips-box h5 {
          font-size: 0.85rem;
          color: #a5b4fc;
          margin-bottom: 0.25rem;
        }

        .modal-tips-box p {
          font-size: 0.8rem;
          color: #e0e7ff;
          line-height: 1.45;
        }

        .modal-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 1.5rem;
          padding-top: 1.25rem;
          border-top: 1px solid var(--border-subtle);
        }
      `}</style>
    </>
  );
}
