import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, CheckCircle2, AlertTriangle, Briefcase, ArrowRight, 
  Upload, Tag, ListChecks, ChevronRight, Zap, Target, TrendingUp,
  Award, ShieldAlert, Cpu, AlertCircle, FileText
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import ScoreGauge from '../components/ScoreGauge';
import WeakWordsTable from '../components/WeakWordsTable';

export default function ResumeAnalysis() {
  const navigate = useNavigate();
  const { analysisResult, uploadedFile, completedTasks, toggleTask, loadPreset } = useResume();

  if (!analysisResult) {
    return (
      <div className="page-wrapper container text-center">
        <div className="glass-card p-5 max-w-lg mx-auto">
          <Upload className="text-indigo mx-auto mb-3" size={40} />
          <h2 className="text-white text-xl font-bold mb-2">No Resume Analyzed Yet</h2>
          <p className="text-secondary mb-4">Please upload a resume or select a preset template to view your AI analysis report.</p>
          <Link to="/upload" className="btn btn-primary">
            <span>Upload Resume</span>
          </Link>
        </div>
      </div>
    );
  }

  // Handle case where uploaded file is an image or unparseable/empty text
  if (analysisResult.insufficientText) {
    return (
      <div className="page-wrapper container">
        <div className="insufficient-text-card glass-card text-center">
          <div className="warning-big-icon">
            <AlertCircle size={44} className="text-amber" />
          </div>
          <h2 className="text-white text-2xl font-bold mb-2">Insufficient Text Detected in Document</h2>
          <p className="insufficient-sub text-secondary mb-4">
            We could not extract readable text layers from <strong>"{uploadedFile?.name || 'Uploaded File'}"</strong>.
            This usually happens if the PDF is a scanned flattened image without OCR, password-protected, or blank.
          </p>

          <div className="insufficient-tips glass-card mb-4 text-left">
            <h4 className="text-white font-semibold text-sm mb-2 flex items-center gap-2">
              <Sparkles size={15} className="text-indigo" />
              How to fix this for ATS screening:
            </h4>
            <ul className="text-secondary text-sm space-y-1.5 list-disc pl-5">
              <li>Export your resume directly from Microsoft Word, Google Docs, or Canva as standard <strong>Text-based PDF</strong>.</li>
              <li>Avoid taking a screenshot or photo of your printed resume.</li>
              <li>Or test the analyzer instantly using one of our sample profiles below.</li>
            </ul>
          </div>

          <div className="insufficient-actions-row">
            <Link to="/upload" className="btn btn-primary">
              <Upload size={16} />
              <span>Upload New PDF / DOCX</span>
            </Link>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => {
                loadPreset('frontend-dev');
              }}
            >
              <Sparkles size={16} />
              <span>Load Frontend Sample Demo</span>
            </button>
          </div>
        </div>

        <style>{`
          .insufficient-text-card {
            max-width: 680px;
            margin: 2rem auto;
            padding: 3rem 2.5rem;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .warning-big-icon {
            width: 72px;
            height: 72px;
            border-radius: var(--radius-full);
            background: rgba(245, 158, 11, 0.15);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 1.5rem;
            border: 1px solid rgba(245, 158, 11, 0.3);
          }
          .insufficient-sub {
            font-size: 0.95rem;
            line-height: 1.6;
            max-width: 540px;
          }
          .insufficient-tips {
            padding: 1.25rem 1.5rem;
            background: rgba(15, 23, 42, 0.6);
            width: 100%;
          }
          .insufficient-actions-row {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
            justify-content: center;
          }
        `}</style>
      </div>
    );
  }

  const {
    candidateName,
    candidateTitle,
    detectedRole,
    atsScore,
    scoreBreakdown,
    strengths = [],
    weakWords = [],
    missingKeywords = [],
    existingSkills = [],
    recommendedSkills = [],
    improvementSuggestions = [],
    suitableJobRoles = []
  } = analysisResult;

  return (
    <div className="page-wrapper container">
      {/* Top Profile Summary Bar */}
      <div className="analysis-profile-bar glass-card">
        <div className="profile-info-left">
          <div className="profile-badge-avatar">
            {candidateName.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="profile-name-row">
              <h1 className="profile-name">{candidateName}</h1>
              <span className="badge badge-indigo">{detectedRole}</span>
            </div>
            <p className="profile-sub">
              {candidateTitle} &bull; Analyzed file: <strong>{uploadedFile?.name || 'Resume.pdf'}</strong>
            </p>
          </div>
        </div>

        <div className="profile-actions-right">
          <Link to="/upload" className="btn btn-secondary btn-sm">
            <Upload size={14} />
            <span>Upload New Resume</span>
          </Link>

          <Link to="/jobs" className="btn btn-primary btn-sm">
            <Briefcase size={14} />
            <span>Explore Matched Jobs</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* 1. Overall ATS Score Gauge Section */}
      <ScoreGauge score={atsScore} breakdown={scoreBreakdown} />

      {/* 2-Column Grid: Strengths & Missing Keywords */}
      <div className="grid-2 mb-4">
        {/* Resume Strengths Card */}
        <div className="glass-card analysis-card">
          <div className="card-header-clean">
            <div className="card-header-icon bg-emerald">
              <CheckCircle2 size={18} />
            </div>
            <div>
              <h3>Key Resume Strengths</h3>
              <p className="card-header-sub">Aspects where your resume excels in automated screenings</p>
            </div>
          </div>

          <div className="strengths-list">
            {strengths.map((st, i) => (
              <div key={i} className="strength-item">
                <div className="strength-check">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <h4 className="strength-title">{st.title}</h4>
                  <p className="strength-desc">{st.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Missing Keywords Card */}
        <div className="glass-card analysis-card">
          <div className="card-header-clean">
            <div className="card-header-icon bg-amber">
              <Tag size={18} />
            </div>
            <div>
              <h3>Missing Target Keywords</h3>
              <p className="card-header-sub">Industry keywords expected by recruiters for {detectedRole}</p>
            </div>
          </div>

          <p className="keyword-card-explanation">
            Adding these keywords to your projects or skills matrix can significantly raise your ATS pass rate:
          </p>

          <div className="skills-tag-wrap mb-4">
            {missingKeywords.length > 0 ? (
              missingKeywords.map((kw) => (
                <span key={kw} className="skill-tag missing">
                  + {kw}
                </span>
              ))
            ) : (
              <span className="text-sm text-emerald">Great job! All top core keywords are represented.</span>
            )}
          </div>

          <div className="keyword-tip-box">
            <span className="tip-badge">Pro Tip</span>
            <p>Ensure added keywords appear naturally in context with real project outcomes rather than keyword stuffing.</p>
          </div>
        </div>
      </div>

      {/* 2. Weak Words & Better Replacements Table */}
      <WeakWordsTable weakWords={weakWords} />

      {/* 3-Column Skills Inventory: Existing vs Recommended vs Suitable Roles */}
      <div className="grid-3 mb-4">
        {/* Existing Extracted Skills */}
        <div className="glass-card analysis-card">
          <div className="card-header-clean">
            <div className="card-header-icon bg-indigo">
              <Cpu size={18} />
            </div>
            <div>
              <h3>Existing Skills</h3>
              <span className="card-header-sub">{existingSkills.length} Detected</span>
            </div>
          </div>

          <div className="skills-tag-wrap">
            {existingSkills.map(skill => (
              <span key={skill} className="skill-tag matched">
                ✓ {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Recommended Career Skills */}
        <div className="glass-card analysis-card">
          <div className="card-header-clean">
            <div className="card-header-icon bg-cyan">
              <TrendingUp size={18} />
            </div>
            <div>
              <h3>Recommended Skills</h3>
              <span className="card-header-sub">High-ROI next skills</span>
            </div>
          </div>

          <div className="skills-tag-wrap">
            {recommendedSkills.map(skill => (
              <span key={skill} className="skill-tag recommended">
                ⭐ {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Suitable Job Roles */}
        <div className="glass-card analysis-card">
          <div className="card-header-clean">
            <div className="card-header-icon bg-purple">
              <Briefcase size={18} />
            </div>
            <div>
              <h3>Suitable Job Roles</h3>
              <span className="card-header-sub">Optimal career alignment</span>
            </div>
          </div>

          <div className="suitable-roles-list">
            {suitableJobRoles.map(role => (
              <Link 
                key={role} 
                to={`/jobs?search=${encodeURIComponent(role.split(' ')[0])}`} 
                className="suitable-role-pill"
              >
                <span>{role}</span>
                <ChevronRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Actionable Improvement Checklist */}
      <div className="glass-card analysis-card mb-4">
        <div className="card-header-clean">
          <div className="card-header-icon bg-indigo">
            <ListChecks size={18} />
          </div>
          <div>
            <h3>Prioritized Improvement Checklist</h3>
            <p className="card-header-sub">Actionable steps to reach a 95+ ATS score</p>
          </div>
        </div>

        <div className="checklist-items-grid">
          {improvementSuggestions.map((sugg) => {
            const isDone = completedTasks.includes(sugg.id);
            return (
              <div 
                key={sugg.id} 
                className={`checklist-item glass-card ${isDone ? 'is-completed' : ''}`}
                onClick={() => toggleTask(sugg.id)}
              >
                <div className="checklist-left">
                  <div className={`checkbox-custom ${isDone ? 'checked' : ''}`}>
                    {isDone && <CheckCircle2 size={16} className="text-white" />}
                  </div>
                  <div>
                    <div className="sugg-title-row">
                      <h4 className={`sugg-title ${isDone ? 'strikethrough' : ''}`}>{sugg.title}</h4>
                      <span className={`badge ${sugg.priority === 'High' ? 'badge-rose' : sugg.priority === 'Medium' ? 'badge-amber' : 'badge-indigo'}`}>
                        {sugg.priority} Priority
                      </span>
                    </div>
                    <p className="sugg-desc">{sugg.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Action CTA */}
      <div className="jobs-matched-banner glass-card">
        <div className="jobs-banner-left">
          <Sparkles className="text-indigo" size={28} />
          <div>
            <h3 className="text-white font-bold text-lg">Ready to see matching job openings?</h3>
            <p className="text-secondary text-sm">
              We dynamically matched your {existingSkills.length} verified skills with current positions in our job index.
            </p>
          </div>
        </div>

        <Link to="/jobs" className="btn btn-primary btn-lg">
          <span>View Matched Jobs</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      <style>{`
        .analysis-profile-bar {
          padding: 1.5rem 2rem;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .profile-info-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .profile-badge-avatar {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          background: var(--gradient-brand);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 700;
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.4);
        }

        .profile-name-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.2rem;
        }

        .profile-name {
          font-size: 1.35rem;
          color: #ffffff;
        }

        .profile-sub {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .profile-actions-right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .analysis-card {
          padding: 1.75rem;
        }

        .card-header-clean {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }

        .card-header-icon {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .card-header-icon.bg-emerald {
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .card-header-icon.bg-amber {
          background: rgba(245, 158, 11, 0.15);
          color: #f59e0b;
          border: 1px solid rgba(245, 158, 11, 0.3);
        }

        .card-header-icon.bg-indigo {
          background: rgba(99, 102, 241, 0.15);
          color: #818cf8;
          border: 1px solid rgba(99, 102, 241, 0.3);
        }

        .card-header-icon.bg-cyan {
          background: rgba(6, 182, 212, 0.15);
          color: #06b6d4;
          border: 1px solid rgba(6, 182, 212, 0.3);
        }

        .card-header-icon.bg-purple {
          background: rgba(168, 85, 247, 0.15);
          color: #c084fc;
          border: 1px solid rgba(168, 85, 247, 0.3);
        }

        .card-header-sub {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .strengths-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .strength-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .strength-check {
          color: var(--accent-emerald);
          margin-top: 0.15rem;
          flex-shrink: 0;
        }

        .strength-title {
          font-size: 0.925rem;
          color: #ffffff;
          margin-bottom: 0.2rem;
        }

        .strength-desc {
          font-size: 0.825rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .keyword-card-explanation {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .keyword-tip-box {
          background: rgba(99, 102, 241, 0.08);
          border: 1px solid rgba(99, 102, 241, 0.2);
          border-radius: var(--radius-md);
          padding: 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .tip-badge {
          font-size: 0.7rem;
          font-weight: 700;
          color: #a5b4fc;
          text-transform: uppercase;
        }

        .keyword-tip-box p {
          font-size: 0.8rem;
          color: #cbd5e1;
        }

        .suitable-roles-list {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .suitable-role-pill {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-subtle);
          padding: 0.6rem 0.85rem;
          border-radius: var(--radius-md);
          color: #ffffff;
          font-size: 0.85rem;
          font-weight: 500;
          transition: all 0.2s ease;
        }

        .suitable-role-pill:hover {
          background: rgba(99, 102, 241, 0.15);
          border-color: rgba(99, 102, 241, 0.4);
          transform: translateX(3px);
        }

        .checklist-items-grid {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .checklist-item {
          padding: 1.15rem;
          background: rgba(15, 23, 42, 0.5);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .checklist-item:hover {
          border-color: rgba(99, 102, 241, 0.3);
          background: rgba(30, 41, 59, 0.5);
        }

        .checklist-item.is-completed {
          opacity: 0.65;
          background: rgba(16, 185, 129, 0.05);
          border-color: rgba(16, 185, 129, 0.2);
        }

        .checklist-left {
          display: flex;
          align-items: flex-start;
          gap: 0.85rem;
        }

        .checkbox-custom {
          width: 20px;
          height: 20px;
          border-radius: 4px;
          border: 2px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 0.15rem;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }

        .checkbox-custom.checked {
          background: var(--accent-emerald);
          border-color: var(--accent-emerald);
        }

        .sugg-title-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 0.3rem;
          flex-wrap: wrap;
        }

        .sugg-title {
          font-size: 0.95rem;
          color: #ffffff;
          font-weight: 600;
        }

        .sugg-title.strikethrough {
          text-decoration: line-through;
          color: var(--text-muted);
        }

        .sugg-desc {
          font-size: 0.825rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .jobs-matched-banner {
          padding: 1.75rem 2rem;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(17, 24, 39, 0.9) 100%);
          border-color: rgba(99, 102, 241, 0.3);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .jobs-banner-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .mb-4 {
          margin-bottom: 2rem;
        }

        @media (max-width: 768px) {
          .analysis-profile-bar {
            flex-direction: column;
            align-items: flex-start;
          }
          .profile-actions-right {
            width: 100%;
            justify-content: space-between;
          }
          .jobs-matched-banner {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}
