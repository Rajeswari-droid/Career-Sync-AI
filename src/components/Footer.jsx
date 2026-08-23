import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Shield, Cpu, Target, ArrowUpRight, Github, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand-col">
            <Link to="/" className="brand-logo mb-3">
              <div className="brand-icon-wrapper">
                <Sparkles size={20} />
              </div>
              <span className="brand-title">Career Sync <span className="brand-accent">AI</span></span>
            </Link>
            <p className="footer-tagline">
              Empowering engineers and professionals with AI-driven ATS resume optimization, deterministic skill-gap detection, and intelligent job matching.
            </p>
            <div className="footer-badge-list">
              <span className="badge badge-indigo">
                <Cpu size={12} /> Local AI Engine
              </span>
              <span className="badge badge-emerald">
                <Shield size={12} /> 100% Privacy First
              </span>
            </div>
          </div>

          {/* Core Modules */}
          <div className="footer-col">
            <h4 className="footer-heading">Platform Modules</h4>
            <ul className="footer-links">
              <li><Link to="/upload">Resume Upload & Parser</Link></li>
              <li><Link to="/analysis">ATS Score & Weak Word Fixer</Link></li>
              <li><Link to="/jobs">Skill-Matched Job Board</Link></li>
              <li><Link to="/insights">Career Growth Roadmap</Link></li>
            </ul>
          </div>

          {/* Features */}
          <div className="footer-col">
            <h4 className="footer-heading">Key Features</h4>
            <ul className="footer-links">
              <li><span>Real-time ATS Score Gauge</span></li>
              <li><span>Action Verb Enhancer</span></li>
              <li><span>Deterministic Match % Math</span></li>
              <li><span>Skill Gap Identification</span></li>
            </ul>
          </div>

          {/* Supported Profiles */}
          <div className="footer-col">
            <h4 className="footer-heading">Target Roles</h4>
            <ul className="footer-links">
              <li><span>Frontend & UI/UX Engineers</span></li>
              <li><span>Full Stack & Backend Developers</span></li>
              <li><span>Data Scientists & AI Engineers</span></li>
              <li><span>Product & Engineering Managers</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} Career Sync AI. Designed for high-impact career navigation.
          </p>
          <div className="footer-status-pill">
            <span className="status-dot"></span>
            <span>All Systems Operational (MVP v1.0)</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-container {
          background: rgba(7, 10, 19, 0.95);
          border-top: 1px solid var(--border-subtle);
          padding: 3.5rem 0 2rem;
          margin-top: auto;
          position: relative;
          z-index: 10;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 2.5rem;
          margin-bottom: 3rem;
        }

        .footer-brand-col {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .footer-tagline {
          font-size: 0.875rem;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 340px;
        }

        .footer-badge-list {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-top: 0.5rem;
        }

        .footer-heading {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-light);
          margin-bottom: 1rem;
          letter-spacing: -0.01em;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .footer-links li a,
        .footer-links li span {
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: color 0.2s ease;
        }

        .footer-links li a:hover {
          color: var(--accent-indigo-light);
        }

        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-subtle);
          flex-wrap: wrap;
          gap: 1rem;
        }

        .copyright-text {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .footer-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.3rem 0.75rem;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.25);
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          color: #a7f3d0;
        }

        .status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent-emerald);
          box-shadow: 0 0 8px var(--accent-emerald);
        }

        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
}
