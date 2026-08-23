import React, { useState, useEffect } from 'react';
import { Sparkles, FileText, CheckCircle2, Cpu, Search, Database } from 'lucide-react';

export default function LoadingScanner({ fileName = 'Resume.pdf' }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(12);

  const steps = [
    { label: 'Parsing PDF document structure & text layers', icon: FileText },
    { label: 'Executing ATS scoring algorithm & passive verb detection', icon: Cpu },
    { label: 'Extracting skill matrix & identifying missing keywords', icon: Search },
    { label: 'Computing deterministic job matching percentages', icon: Database }
  ];

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setStepIndex(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 450);

    const progressInterval = setInterval(() => {
      setProgress(prev => (prev < 98 ? prev + Math.floor(Math.random() * 8) + 4 : 98));
    }, 120);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="scanner-container glass-card">
      <div className="scanner-header">
        <div className="scanner-chip">
          <Sparkles size={16} className="text-indigo" />
          <span>AI ATS Parser in Progress</span>
        </div>
        <span className="scanner-pct">{Math.min(100, progress)}%</span>
      </div>

      {/* Visual Laser Scan Graphic */}
      <div className="scanner-visual">
        <div className="document-sheet">
          <div className="sheet-header-line"></div>
          <div className="sheet-text-line" style={{ width: '80%' }}></div>
          <div className="sheet-text-line" style={{ width: '92%' }}></div>
          <div className="sheet-text-line" style={{ width: '65%' }}></div>
          
          <div className="sheet-grid-lines">
            <div className="sheet-block" style={{ width: '45%' }}></div>
            <div className="sheet-block" style={{ width: '45%' }}></div>
          </div>

          <div className="sheet-text-line" style={{ width: '75%' }}></div>
          <div className="sheet-text-line" style={{ width: '88%' }}></div>

          {/* Glowing Laser Scan Bar */}
          <div className="laser-bar"></div>
        </div>
      </div>

      <div className="file-analyzing-pill">
        <FileText size={15} />
        <span>{fileName}</span>
      </div>

      {/* Step Indicators */}
      <div className="scanner-steps-list">
        {steps.map((step, idx) => {
          const isDone = idx < stepIndex;
          const isCurrent = idx === stepIndex;
          const Icon = step.icon;

          return (
            <div 
              key={step.label} 
              className={`scanner-step-item ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`}
            >
              <div className="step-status-icon">
                {isDone ? (
                  <CheckCircle2 size={16} className="text-emerald" />
                ) : (
                  <Icon size={16} className={isCurrent ? 'text-indigo animate-spin-slow' : 'text-muted'} />
                )}
              </div>
              <span className="step-label">{step.label}</span>
            </div>
          );
        })}
      </div>

      <style>{`
        .scanner-container {
          padding: 2.5rem 2rem;
          max-width: 580px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.75rem;
          box-shadow: 0 0 40px rgba(99, 102, 241, 0.2);
          border-color: rgba(99, 102, 241, 0.3);
        }

        .scanner-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .scanner-chip {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(99, 102, 241, 0.15);
          border: 1px solid rgba(99, 102, 241, 0.3);
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 600;
          color: #c7d2fe;
        }

        .scanner-pct {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          font-weight: 700;
          color: #ffffff;
        }

        .scanner-visual {
          width: 220px;
          height: 160px;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.6);
        }

        .document-sheet {
          width: 140px;
          height: 120px;
          background: #1e293b;
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 10px;
          display: flex;
          flex-direction: column;
          gap: 7px;
          position: relative;
        }

        .sheet-header-line {
          height: 8px;
          width: 60%;
          background: var(--accent-indigo);
          border-radius: 2px;
        }

        .sheet-text-line {
          height: 5px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 2px;
        }

        .sheet-grid-lines {
          display: flex;
          justify-content: space-between;
          gap: 6px;
          margin: 3px 0;
        }

        .sheet-block {
          height: 18px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 2px;
        }

        .laser-bar {
          position: absolute;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, transparent, #06b6d4, #6366f1, #d946ef, transparent);
          box-shadow: 0 0 12px #6366f1, 0 0 20px #06b6d4;
          animation: scanMotion 2s infinite ease-in-out;
        }

        @keyframes scanMotion {
          0% { top: 0%; opacity: 0.8; }
          50% { top: 96%; opacity: 1; }
          100% { top: 0%; opacity: 0.8; }
        }

        .file-analyzing-pill {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.05);
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-md);
        }

        .scanner-steps-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          width: 100%;
        }

        .scanner-step-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          transition: all 0.3s ease;
        }

        .scanner-step-item.current {
          color: #ffffff;
          font-weight: 500;
        }

        .scanner-step-item.done {
          color: #cbd5e1;
        }

        .step-status-icon {
          width: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </div>
  );
}
