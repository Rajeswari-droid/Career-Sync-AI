import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, TrendingUp, BookOpen, Target, CheckCircle2, 
  ArrowRight, Award, DollarSign, Clock, Layers, Sparkles, Download, Check
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';

export default function CareerInsights() {
  const { analysisResult, completedTasks, toggleTask } = useResume();
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!analysisResult) {
    return (
      <div className="page-wrapper container text-center">
        <div className="glass-card p-5 max-w-lg mx-auto">
          <Compass className="text-indigo mx-auto mb-3" size={40} />
          <h2 className="text-white text-xl font-bold mb-2">No Analysis Profile Available</h2>
          <p className="text-secondary mb-4">Please upload or analyze a resume to generate your personalized career insights.</p>
          <Link to="/upload" className="btn btn-primary">
            <span>Upload Resume</span>
          </Link>
        </div>
      </div>
    );
  }

  const {
    candidateName,
    detectedRole,
    atsScore,
    existingSkills = [],
    recommendedSkills = [],
    suitableJobRoles = [],
    improvementSuggestions = []
  } = analysisResult;

  // Calculate dynamic projected score
  const totalTasks = Math.max(1, improvementSuggestions.length);
  const doneCount = completedTasks.length;
  const progressRatio = doneCount / totalTasks;
  const projectedScore = Math.min(99, Math.round(atsScore + ((100 - atsScore) * progressRatio * 0.8)));

  // Career Progression Paths tailored by detectedRole
  const careerPaths = [
    {
      role: suitableJobRoles[0] || 'Senior Engineer',
      salaryRange: '$145,000 - $185,000 / yr',
      demandLevel: 'Very High (+24% YoY)',
      difficulty: 'Moderate',
      keyGaps: recommendedSkills.slice(0, 2),
      timeframe: '3 - 6 Months'
    },
    {
      role: suitableJobRoles[1] || 'Technical Lead / Architect',
      salaryRange: '$170,000 - $220,000 / yr',
      demandLevel: 'High (+18% YoY)',
      difficulty: 'Advanced',
      keyGaps: recommendedSkills.slice(1, 4),
      timeframe: '6 - 12 Months'
    },
    {
      role: suitableJobRoles[2] || 'Engineering / Product Manager',
      salaryRange: '$160,000 - $210,000 / yr',
      demandLevel: 'High (+15% YoY)',
      difficulty: 'Leadership Focus',
      keyGaps: ['Cross-functional Alignment', 'Roadmapping', 'Agile Governance'],
      timeframe: '6 - 18 Months'
    }
  ];

  // Learning Roadmap Courses/Modules
  const learningRoadmap = recommendedSkills.slice(0, 4).map((skill, index) => ({
    skill,
    level: index === 0 ? 'Essential' : index === 1 ? 'High Impact' : 'Differentiating',
    hours: 15 + (index * 10),
    topics: ['Core Architecture', 'Production Patterns', 'Hands-on Portfolio Project'],
    linkName: `Master ${skill} for ${detectedRole}`
  }));

  const handleExportSummary = () => {
    const summaryText = `CAREER SYNC AI - CAREER INSIGHTS REPORT
=======================================
Candidate: ${candidateName}
Detected Role: ${detectedRole}
Current ATS Score: ${atsScore}/100
Projected ATS Score: ${projectedScore}/100

EXISTING SKILLS:
${existingSkills.join(', ')}

RECOMMENDED HIGH-IMPACT SKILLS TO LEARN:
${recommendedSkills.join(', ')}

TARGET CAREER PATHS:
${careerPaths.map(p => `- ${p.role}: ${p.salaryRange} (${p.demandLevel})`).join('\n')}

ACTIONABLE IMPROVEMENT CHECKLIST:
${improvementSuggestions.map(s => `[${completedTasks.includes(s.id) ? 'X' : ' '}] ${s.title}: ${s.description}`).join('\n')}
`;

    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${candidateName.replace(/\s+/g, '_')}_Career_Sync_Report.txt`;
    link.click();
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  return (
    <div className="page-wrapper container">
      {/* Header */}
      <div className="insights-header-section">
        <div>
          <span className="badge badge-cyan mb-2">
            <Compass size={14} /> Strategic Career Trajectory
          </span>
          <h1 className="section-title">
            Career Insights & Growth Roadmap
          </h1>
          <p className="section-desc">
            Data-backed career paths, salary benchmarks, and targeted skill acquisition to propel your career forward.
          </p>
        </div>

        <button 
          onClick={handleExportSummary} 
          className="btn btn-secondary btn-sm"
        >
          {downloadSuccess ? <Check size={16} className="text-emerald" /> : <Download size={16} />}
          <span>{downloadSuccess ? 'Report Downloaded' : 'Export Career Plan'}</span>
        </button>
      </div>

      {/* 1. Resume Score Progress & Projection Bar */}
      <div className="score-projection-card glass-card mb-4">
        <div className="projection-left">
          <div className="projection-scores-row">
            <div className="score-box">
              <span className="score-type">Current ATS Score</span>
              <span className="score-digit current">{atsScore}</span>
            </div>
            <div className="projection-arrow">
              <ArrowRight size={22} />
            </div>
            <div className="score-box">
              <span className="score-type">Projected Potential</span>
              <span className="score-digit projected">{projectedScore}</span>
            </div>
          </div>
          <p className="projection-note">
            Completing your <strong>{improvementSuggestions.length} action items</strong> will elevate your resume from the <strong>{atsScore}th</strong> to the <strong>{projectedScore}th</strong> percentile of applicant pools.
          </p>
        </div>

        <div className="projection-right">
          <div className="tasks-progress-header">
            <span className="tasks-progress-label">Action Checklist Progress</span>
            <span className="tasks-progress-val">{doneCount} / {totalTasks} Completed</span>
          </div>
          <div className="tasks-track">
            <div className="tasks-fill" style={{ width: `${(doneCount / totalTasks) * 100}%` }}></div>
          </div>
          <Link to="/analysis" className="btn btn-outline btn-sm mt-3">
            <span>Update Checklist in Analysis</span>
          </Link>
        </div>
      </div>

      {/* 2. Recommended Career Progression Roles */}
      <div className="section-header-clean mb-3">
        <h2 className="text-xl text-white font-bold flex items-center gap-2">
          <TrendingUp className="text-indigo" size={22} />
          Recommended Next-Level Career Roles
        </h2>
        <p className="text-secondary text-sm">
          High-probability career paths that leverage your current skill set with minimal upskilling requirements.
        </p>
      </div>

      <div className="grid-3 mb-4">
        {careerPaths.map((path, idx) => (
          <div key={path.role} className="career-path-card glass-card">
            <div className="path-header">
              <span className="badge badge-indigo">Path 0{idx + 1}</span>
              <span className="badge badge-emerald">{path.demandLevel}</span>
            </div>

            <h3 className="path-role-name">{path.role}</h3>

            <div className="path-metrics-list">
              <div className="path-metric-row">
                <DollarSign size={15} className="text-emerald" />
                <span><strong>{path.salaryRange}</strong></span>
              </div>
              <div className="path-metric-row">
                <Clock size={15} className="text-cyan" />
                <span>Transition Timeframe: <strong>{path.timeframe}</strong></span>
              </div>
              <div className="path-metric-row">
                <Layers size={15} className="text-amber" />
                <span>Skill Difficulty: <strong>{path.difficulty}</strong></span>
              </div>
            </div>

            <div className="path-gaps-box">
              <span className="gaps-label">Key Competency Gaps to Bridge:</span>
              <div className="skills-tag-wrap mt-1">
                {path.keyGaps.map(gap => (
                  <span key={gap} className="skill-tag recommended">
                    + {gap}
                  </span>
                ))}
              </div>
            </div>

            <Link 
              to={`/jobs?search=${encodeURIComponent(path.role.split(' ')[0])}`} 
              className="btn btn-secondary btn-sm mt-auto"
            >
              <span>Explore {path.role} Openings</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>

      {/* 3. Skill Acquisition Roadmap */}
      <div className="glass-card p-4 mb-4">
        <div className="roadmap-header">
          <div className="roadmap-title-wrap">
            <BookOpen className="text-cyan" size={22} />
            <div>
              <h3>High-ROI Skills Acquisition Roadmap</h3>
              <p className="text-secondary text-sm">
                Targeted technical proficiencies that maximize candidate interview callback rates for {detectedRole} positions.
              </p>
            </div>
          </div>
        </div>

        <div className="roadmap-timeline">
          {learningRoadmap.map((item, index) => (
            <div key={item.skill} className="roadmap-step-card glass-card">
              <div className="roadmap-step-left">
                <div className="roadmap-step-num">Step {index + 1}</div>
                <h4 className="roadmap-skill-title">{item.skill}</h4>
                <span className="badge badge-cyan">{item.level}</span>
              </div>

              <div className="roadmap-step-details">
                <div className="roadmap-topics-list">
                  <span className="topics-heading">Core Milestones:</span>
                  <div className="topics-pills">
                    {item.topics.map(t => (
                      <span key={t} className="topic-pill">&bull; {t}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="roadmap-step-right">
                <span className="roadmap-hours">~{item.hours} hrs study</span>
                <span className="badge badge-emerald">High Job Demand</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .insights-header-section {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .score-projection-card {
          padding: 2rem;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 2.5rem;
          align-items: center;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(17, 24, 39, 0.85) 100%);
          border-color: rgba(99, 102, 241, 0.25);
        }

        .projection-scores-row {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 0.75rem;
        }

        .score-box {
          display: flex;
          flex-direction: column;
        }

        .score-type {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
          letter-spacing: 0.04em;
        }

        .score-digit {
          font-family: var(--font-heading);
          font-size: 2.75rem;
          font-weight: 800;
          line-height: 1;
        }

        .score-digit.current {
          color: #ffffff;
        }

        .score-digit.projected {
          background: var(--gradient-emerald);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .projection-arrow {
          color: var(--accent-indigo-light);
        }

        .projection-note {
          font-size: 0.885rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .projection-right {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          background: rgba(0, 0, 0, 0.25);
          padding: 1.25rem;
          border-radius: var(--radius-md);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .tasks-progress-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.825rem;
        }

        .tasks-progress-label {
          color: #ffffff;
          font-weight: 600;
        }

        .tasks-progress-val {
          color: #6ee7b7;
          font-family: var(--font-mono);
        }

        .tasks-track {
          height: 8px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .tasks-fill {
          height: 100%;
          background: var(--gradient-brand);
          border-radius: var(--radius-full);
          transition: width 0.6s ease;
        }

        .section-header-clean {
          margin-bottom: 1.5rem;
        }

        .career-path-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .path-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .path-role-name {
          font-size: 1.2rem;
          color: #ffffff;
        }

        .path-metrics-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          font-size: 0.825rem;
          color: var(--text-secondary);
        }

        .path-metric-row {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .path-gaps-box {
          background: rgba(0, 0, 0, 0.2);
          padding: 0.85rem;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .gaps-label {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
        }

        .roadmap-header {
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-subtle);
        }

        .roadmap-title-wrap {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .roadmap-timeline {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .roadmap-step-card {
          padding: 1.25rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .roadmap-step-left {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          min-width: 180px;
        }

        .roadmap-step-num {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 700;
        }

        .roadmap-skill-title {
          font-size: 1.1rem;
          color: #ffffff;
        }

        .roadmap-step-details {
          flex: 1;
        }

        .topics-heading {
          font-size: 0.75rem;
          color: var(--text-muted);
          display: block;
          margin-bottom: 0.25rem;
        }

        .topics-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .topic-pill {
          font-size: 0.8rem;
          color: #cbd5e1;
        }

        .roadmap-step-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.35rem;
        }

        .roadmap-hours {
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-family: var(--font-mono);
        }

        .mb-3 { margin-bottom: 1.25rem; }
        .mb-4 { margin-bottom: 2rem; }

        @media (max-width: 800px) {
          .score-projection-card {
            grid-template-columns: 1fr;
          }
          .roadmap-step-card {
            flex-direction: column;
            align-items: flex-start;
          }
          .roadmap-step-right {
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}
