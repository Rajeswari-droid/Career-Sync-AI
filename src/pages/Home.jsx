import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Upload, Sparkles, ArrowRight, BarChart3, Zap, 
  Briefcase, FileText, Cpu, CheckCircle2, ChevronRight
} from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-clean-page">
      {/* 1. Hero Section */}
      <section className="clean-hero-section">
        <div className="container">
          <div className="clean-hero-content text-center">
            {/* Minimal Badge */}
            <div className="hero-pill-badge">
              <Sparkles size={14} className="text-indigo" />
              <span>AI-Powered Career Intelligence</span>
            </div>

            {/* Main Headline */}
            <h1 className="clean-hero-title">
              Your Resume. Your Score. <span className="text-gradient">Your Next Job.</span>
            </h1>

            {/* Subheading */}
            <p className="clean-hero-sub">
              Career Sync AI analyzes your resume, identifies what to improve, and helps you discover relevant job opportunities.
            </p>

            {/* CTA Buttons */}
            <div className="hero-action-buttons">
              <Link to="/upload" className="btn btn-primary btn-lg pulse-glow">
                <Upload size={18} />
                <span>Upload My Resume</span>
              </Link>

              <Link to="/upload" className="btn btn-secondary btn-lg">
                <Sparkles size={18} className="text-indigo" />
                <span>Try Demo</span>
              </Link>
            </div>

            {/* Trust / Info Line */}
            <div className="trust-info-line">
              <span>Resume Analysis</span>
              <span className="dot-sep">&bull;</span>
              <span>ATS Insights</span>
              <span className="dot-sep">&bull;</span>
              <span>Smart Job Matching</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Simple Product Visual: Minimal Workflow Card */}
      <section className="workflow-visual-section">
        <div className="container">
          <div className="workflow-visual-card glass-card">
            <div className="workflow-steps-horizontal">
              {/* Step 1: Resume */}
              <div className="workflow-node">
                <div className="node-icon-box">
                  <FileText size={22} className="text-indigo" />
                </div>
                <div className="node-text">
                  <span className="node-title">Resume</span>
                  <span className="node-desc">Upload PDF / DOCX</span>
                </div>
              </div>

              {/* Connector Arrow */}
              <div className="workflow-connector">
                <div className="connector-line"></div>
                <ChevronRight size={18} className="connector-arrow" />
              </div>

              {/* Step 2: AI Analysis */}
              <div className="workflow-node">
                <div className="node-icon-box">
                  <Cpu size={22} className="text-cyan" />
                </div>
                <div className="node-text">
                  <span className="node-title">AI Analysis</span>
                  <span className="node-desc">Parser & Action Verbs</span>
                </div>
              </div>

              {/* Connector Arrow */}
              <div className="workflow-connector">
                <div className="connector-line"></div>
                <ChevronRight size={18} className="connector-arrow" />
              </div>

              {/* Step 3: ATS Score */}
              <div className="workflow-node">
                <div className="node-icon-box">
                  <BarChart3 size={22} className="text-emerald" />
                </div>
                <div className="node-text">
                  <span className="node-title">ATS Score</span>
                  <span className="node-desc">Diagnostics & Gaps</span>
                </div>
              </div>

              {/* Connector Arrow */}
              <div className="workflow-connector">
                <div className="connector-line"></div>
                <ChevronRight size={18} className="connector-arrow" />
              </div>

              {/* Step 4: Job Matching */}
              <div className="workflow-node">
                <div className="node-icon-box">
                  <Briefcase size={22} className="text-violet" />
                </div>
                <div className="node-text">
                  <span className="node-title">Job Matching</span>
                  <span className="node-desc">Exact Skill Math %</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Feature Cards */}
      <section className="clean-features-section">
        <div className="container">
          <div className="grid-3">
            {/* Feature 1: ATS Resume Analysis */}
            <div className="clean-feature-card glass-card">
              <div className="feature-icon-wrapper bg-indigo-subtle">
                <BarChart3 size={24} className="text-indigo" />
              </div>
              <h3 className="feature-heading">ATS Resume Analysis</h3>
              <p className="feature-body">
                Get an estimated ATS score and identify resume structure, keyword and content issues.
              </p>
            </div>

            {/* Feature 2: Smart Resume Improvements */}
            <div className="clean-feature-card glass-card">
              <div className="feature-icon-wrapper bg-amber-subtle">
                <Zap size={24} className="text-amber" />
              </div>
              <h3 className="feature-heading">Smart Resume Improvements</h3>
              <p className="feature-body">
                Find weak phrases, better professional alternatives, missing keywords and recommended skills.
              </p>
            </div>

            {/* Feature 3: Personalized Job Matching */}
            <div className="clean-feature-card glass-card">
              <div className="feature-icon-wrapper bg-emerald-subtle">
                <Briefcase size={24} className="text-emerald" />
              </div>
              <h3 className="feature-heading">Personalized Job Matching</h3>
              <p className="feature-body">
                Discover relevant job opportunities based on your resume skills and career interests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How It Works (Simple 3-Step) */}
      <section className="clean-how-section">
        <div className="container">
          <div className="clean-section-header text-center">
            <span className="badge badge-indigo mb-2">How It Works</span>
            <h2 className="clean-section-title">Three Steps to Career Advancement</h2>
          </div>

          <div className="grid-3 mt-4">
            <div className="how-step-card glass-card">
              <div className="step-num-badge">01</div>
              <h4 className="how-step-title">Upload Resume</h4>
              <p className="how-step-desc">
                Upload your resume and let Career Sync AI analyse it.
              </p>
            </div>

            <div className="how-step-card glass-card">
              <div className="step-num-badge">02</div>
              <h4 className="how-step-title">Improve Your Resume</h4>
              <p className="how-step-desc">
                Get ATS insights, keyword recommendations and better wording suggestions.
              </p>
            </div>

            <div className="how-step-card glass-card">
              <div className="step-num-badge">03</div>
              <h4 className="how-step-title">Discover & Apply</h4>
              <p className="how-step-desc">
                Find matching job opportunities and apply through the original external job source.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <section className="clean-cta-section">
        <div className="container">
          <div className="clean-cta-card glass-card text-center">
            <h2 className="cta-headline">Ready to improve your resume?</h2>
            <p className="cta-subheading">
              Upload your resume and discover what you can improve.
            </p>
            <div className="cta-btn-wrap">
              <Link to="/upload" className="btn btn-primary btn-lg pulse-glow">
                <Upload size={18} />
                <span>Analyse My Resume</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .home-clean-page {
          display: flex;
          flex-direction: column;
          gap: 4.5rem;
          padding: 2.5rem 0 4rem;
        }

        /* Hero Section */
        .clean-hero-section {
          padding: 3rem 0 1rem;
        }

        .clean-hero-content {
          max-width: 820px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .hero-pill-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(99, 102, 241, 0.12);
          border: 1px solid rgba(99, 102, 241, 0.3);
          color: #c7d2fe;
          font-size: 0.8rem;
          font-weight: 600;
          padding: 0.35rem 0.9rem;
          border-radius: var(--radius-full);
        }

        .clean-hero-title {
          font-size: 3.4rem;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.03em;
          color: #ffffff;
        }

        .clean-hero-sub {
          font-size: 1.15rem;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 640px;
        }

        .hero-action-buttons {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
          margin-top: 0.5rem;
        }

        .trust-info-line {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
          margin-top: 0.5rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .dot-sep {
          color: rgba(255, 255, 255, 0.2);
        }

        /* Workflow Visual Card */
        .workflow-visual-section {
          padding: 0;
        }

        .workflow-visual-card {
          max-width: 960px;
          margin: 0 auto;
          padding: 2.25rem 2rem;
          background: linear-gradient(180deg, rgba(26, 34, 52, 0.5) 0%, rgba(17, 24, 39, 0.8) 100%);
          border-color: rgba(99, 102, 241, 0.25);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 25px rgba(99, 102, 241, 0.1);
        }

        .workflow-steps-horizontal {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }

        .workflow-node {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          flex: 1;
        }

        .node-icon-box {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .node-text {
          display: flex;
          flex-direction: column;
        }

        .node-title {
          font-family: var(--font-heading);
          font-size: 0.95rem;
          font-weight: 700;
          color: #ffffff;
        }

        .node-desc {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .workflow-connector {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: rgba(99, 102, 241, 0.5);
          flex-shrink: 0;
          padding: 0 0.5rem;
        }

        .connector-line {
          width: 24px;
          height: 2px;
          background: linear-gradient(90deg, rgba(99, 102, 241, 0.2), rgba(99, 102, 241, 0.7));
        }

        .connector-arrow {
          margin-left: -4px;
        }

        /* Feature Cards */
        .clean-features-section {
          padding: 0;
        }

        .clean-feature-card {
          padding: 2.25rem 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          height: 100%;
        }

        .feature-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bg-indigo-subtle {
          background: rgba(99, 102, 241, 0.12);
          border: 1px solid rgba(99, 102, 241, 0.25);
        }

        .bg-amber-subtle {
          background: rgba(245, 158, 11, 0.12);
          border: 1px solid rgba(245, 158, 11, 0.25);
        }

        .bg-emerald-subtle {
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.25);
        }

        .feature-heading {
          font-size: 1.15rem;
          color: #ffffff;
          font-weight: 700;
        }

        .feature-body {
          font-size: 0.9rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        /* How It Works */
        .clean-section-header {
          margin-bottom: 2rem;
        }

        .clean-section-title {
          font-size: 2rem;
          color: #ffffff;
        }

        .how-step-card {
          padding: 2rem 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          height: 100%;
          position: relative;
        }

        .step-num-badge {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent-indigo-light);
          background: rgba(99, 102, 241, 0.1);
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-sm);
          width: fit-content;
        }

        .how-step-title {
          font-size: 1.15rem;
          color: #ffffff;
          font-weight: 700;
        }

        .how-step-desc {
          font-size: 0.885rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        /* Final CTA */
        .clean-cta-section {
          padding-top: 1rem;
        }

        .clean-cta-card {
          max-width: 840px;
          margin: 0 auto;
          padding: 3.5rem 2rem;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(17, 24, 39, 0.85) 100%);
          border-color: rgba(99, 102, 241, 0.3);
          box-shadow: 0 0 35px rgba(99, 102, 241, 0.15);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
        }

        .cta-headline {
          font-size: 2.25rem;
          color: #ffffff;
        }

        .cta-subheading {
          font-size: 1.05rem;
          color: var(--text-secondary);
          max-width: 520px;
        }

        .cta-btn-wrap {
          margin-top: 0.5rem;
        }

        .mt-4 { margin-top: 2rem; }

        @media (max-width: 900px) {
          .workflow-steps-horizontal {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.25rem;
          }
          .workflow-connector {
            transform: rotate(90deg);
            margin-left: 1.25rem;
          }
          .clean-hero-title {
            font-size: 2.4rem;
          }
        }
      `}</style>
    </div>
  );
}
