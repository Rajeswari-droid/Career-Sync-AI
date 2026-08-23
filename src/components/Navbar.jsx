import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Sparkles, FileText, BarChart3, Briefcase, Compass, Upload, Menu, X } from 'lucide-react';
import { useResume } from '../context/ResumeContext';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { analysisResult, activeResume } = useResume();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Home', path: '/', icon: Sparkles },
    { name: 'Upload Resume', path: '/upload', icon: Upload },
    { name: 'Resume Analysis', path: '/analysis', icon: BarChart3, badge: analysisResult ? `${analysisResult.atsScore}/100` : null },
    { name: 'Recommended Jobs', path: '/jobs', icon: Briefcase },
    { name: 'Career Insights', path: '/insights', icon: Compass }
  ];

  return (
    <header className="navbar-container">
      <div className="container">
        <div className="navbar-content">
          {/* Brand Logo */}
          <Link to="/" className="brand-logo" onClick={() => setMobileMenuOpen(false)}>
            <div className="brand-icon-wrapper">
              <Sparkles className="brand-icon" size={22} />
            </div>
            <div className="brand-text-wrapper">
              <span className="brand-title">Career Sync <span className="brand-accent">AI</span></span>
              <span className="brand-subtitle">Smart Career Navigator</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="desktop-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={16} />
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="nav-score-badge">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Active Profile Pill / Action */}
          <div className="navbar-actions">
            <button 
              onClick={() => navigate('/upload')} 
              className="btn btn-primary btn-sm navbar-upload-btn"
            >
              <Upload size={14} />
              <span>Analyse Resume</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="mobile-nav-dropdown glass-card">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="mobile-nav-link-left">
                    <Icon size={18} />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className="nav-score-badge">{item.badge}</span>
                  )}
                </NavLink>
              );
            })}
            <div className="mobile-menu-footer">
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/upload');
                }} 
                className="btn btn-primary btn-sm"
                style={{ width: '100%' }}
              >
                <Upload size={14} />
                <span>Upload New Resume</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .navbar-container {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(11, 15, 25, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-subtle);
          padding: 0.85rem 0;
        }

        .navbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--text-light);
          text-decoration: none;
        }

        .brand-icon-wrapper {
          width: 38px;
          height: 38px;
          border-radius: var(--radius-md);
          background: var(--gradient-brand);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.4);
        }

        .brand-text-wrapper {
          display: flex;
          flex-direction: column;
        }

        .brand-title {
          font-family: var(--font-heading);
          font-size: 1.2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.1;
        }

        .brand-accent {
          background: var(--gradient-brand);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .brand-subtitle {
          font-size: 0.68rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          font-weight: 600;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 0.85rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          border-radius: var(--radius-md);
          transition: all 0.2s ease;
          position: relative;
        }

        .nav-link:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.05);
        }

        .nav-link.active {
          color: #ffffff;
          background: rgba(99, 102, 241, 0.15);
          border: 1px solid rgba(99, 102, 241, 0.3);
        }

        .nav-score-badge {
          background: var(--gradient-brand);
          color: #fff;
          font-size: 0.68rem;
          font-weight: 700;
          padding: 0.15rem 0.4rem;
          border-radius: var(--radius-full);
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .mobile-menu-toggle {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 0.4rem;
        }

        .mobile-nav-dropdown {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          margin-top: 0.75rem;
          padding: 1rem;
        }

        .mobile-nav-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          font-size: 0.95rem;
          font-weight: 500;
        }

        .mobile-nav-link-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .mobile-nav-link.active {
          background: rgba(99, 102, 241, 0.15);
          color: #ffffff;
          border: 1px solid rgba(99, 102, 241, 0.3);
        }

        .mobile-menu-footer {
          margin-top: 0.75rem;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-subtle);
        }

        @media (max-width: 900px) {
          .desktop-nav {
            display: none;
          }
          .mobile-menu-toggle {
            display: block;
          }
          .navbar-upload-btn {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
