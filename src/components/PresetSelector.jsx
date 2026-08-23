import React from 'react';
import { PRESET_RESUMES } from '../data/mockData';
import { useResume } from '../context/ResumeContext';
import { Sparkles, Check, Code, Layers, Brain, BarChart2 } from 'lucide-react';

export default function PresetSelector({ onSelect }) {
  const { activeResume, loadPreset } = useResume();

  const getRoleIcon = (id) => {
    switch (id) {
      case 'frontend-dev': return Code;
      case 'fullstack-dev': return Layers;
      case 'data-scientist': return Brain;
      case 'product-manager': return BarChart2;
      default: return Code;
    }
  };

  const handleSelect = (presetId) => {
    const analyzed = loadPreset(presetId);
    if (onSelect) onSelect(analyzed);
  };

  return (
    <div className="preset-selector-container">
      <div className="preset-header-row">
        <div className="preset-title-wrap">
          <Sparkles size={16} className="text-indigo" />
          <span className="preset-title">Or Test Instantly with Sample Resumes</span>
        </div>
        <span className="preset-hint">1-click demo</span>
      </div>

      <div className="preset-grid">
        {PRESET_RESUMES.map((preset) => {
          const isSelected = activeResume?.id === preset.id;
          const Icon = getRoleIcon(preset.id);

          return (
            <button
              key={preset.id}
              type="button"
              className={`preset-card glass-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handleSelect(preset.id)}
            >
              <div className="preset-card-top">
                <div className="preset-icon-wrap">
                  <Icon size={18} />
                </div>
                {isSelected && (
                  <span className="preset-active-check">
                    <Check size={12} /> Active
                  </span>
                )}
              </div>

              <div className="preset-info">
                <h4 className="preset-role-name">{preset.role}</h4>
                <p className="preset-candidate-name">{preset.name}</p>
                <div className="preset-skills-preview">
                  {preset.skills.slice(0, 3).map(skill => (
                    <span key={skill} className="preset-skill-pill">{skill}</span>
                  ))}
                  {preset.skills.length > 3 && (
                    <span className="preset-skill-pill">+{preset.skills.length - 3}</span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <style>{`
        .preset-selector-container {
          margin-top: 2rem;
          width: 100%;
        }

        .preset-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
        }

        .preset-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .preset-title {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .preset-hint {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .preset-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        .preset-card {
          background: rgba(17, 24, 39, 0.6);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1rem;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .preset-card:hover {
          background: rgba(30, 41, 59, 0.7);
          border-color: rgba(99, 102, 241, 0.4);
          transform: translateY(-2px);
        }

        .preset-card.selected {
          border-color: var(--accent-indigo);
          background: rgba(99, 102, 241, 0.12);
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.25);
        }

        .preset-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .preset-icon-wrap {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.08);
          color: var(--accent-indigo-light);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .preset-active-check {
          display: inline-flex;
          align-items: center;
          gap: 0.2rem;
          font-size: 0.7rem;
          font-weight: 700;
          color: #a7f3d0;
          background: rgba(16, 185, 129, 0.2);
          padding: 0.15rem 0.45rem;
          border-radius: var(--radius-full);
        }

        .preset-role-name {
          font-size: 0.9rem;
          color: #ffffff;
          font-weight: 600;
          margin-bottom: 0.15rem;
        }

        .preset-candidate-name {
          font-size: 0.78rem;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .preset-skills-preview {
          display: flex;
          flex-wrap: wrap;
          gap: 0.3rem;
        }

        .preset-skill-pill {
          font-size: 0.68rem;
          background: rgba(255, 255, 255, 0.06);
          color: #cbd5e1;
          padding: 0.1rem 0.35rem;
          border-radius: 4px;
        }

        @media (max-width: 900px) {
          .preset-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 500px) {
          .preset-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
