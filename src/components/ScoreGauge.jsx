import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, TrendingUp, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ScoreGauge({ score = 75, breakdown = {}, size = 220 }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    // Smooth count-up animation
    let start = 0;
    const duration = 1200;
    const increment = score / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
        if (score >= 80) {
          try {
            confetti({
              particleCount: 50,
              spread: 60,
              origin: { y: 0.6 }
            });
          } catch (e) {}
        }
      } else {
        setAnimatedScore(Math.round(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [score]);

  // Radius and circumference
  const strokeWidth = 14;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  // Determine color & status based on score
  let scoreColor = 'var(--accent-emerald)';
  let scoreGradientId = 'emeraldGradient';
  let ratingText = 'Exceptional Match';
  let ratingDesc = 'Your resume is highly optimized for enterprise ATS screening algorithms.';
  let badgeClass = 'badge-emerald';

  if (score < 60) {
    scoreColor = 'var(--accent-rose)';
    scoreGradientId = 'roseGradient';
    ratingText = 'Needs Critical Revisions';
    ratingDesc = 'Missing key industry keywords and contains weak passive verbs.';
    badgeClass = 'badge-rose';
  } else if (score < 75) {
    scoreColor = 'var(--accent-amber)';
    scoreGradientId = 'amberGradient';
    ratingText = 'Moderate ATS Readiness';
    ratingDesc = 'Solid foundation, but actionable refinements are needed to pass top filters.';
    badgeClass = 'badge-amber';
  } else if (score < 85) {
    scoreColor = 'var(--accent-indigo)';
    scoreGradientId = 'indigoGradient';
    ratingText = 'Competitive ATS Profile';
    ratingDesc = 'Well-structured with strong relevance to target market expectations.';
    badgeClass = 'badge-indigo';
  }

  return (
    <div className="score-gauge-card glass-card">
      <div className="gauge-header">
        <div className="gauge-title-wrap">
          <Award className="text-indigo" size={20} />
          <h3>Overall ATS Score</h3>
        </div>
        <span className={`badge ${badgeClass}`}>{ratingText}</span>
      </div>

      <div className="gauge-body">
        {/* Radial SVG Dial */}
        <div className="svg-dial-wrap" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="score-dial-svg">
            <defs>
              <linearGradient id="emeraldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
              <linearGradient id="indigoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
              <linearGradient id="amberGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id="roseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#f43f5e" />
              </linearGradient>
            </defs>

            {/* Background track circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth={strokeWidth}
              fill="transparent"
            />

            {/* Animated progress circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={`url(#${scoreGradientId})`}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
            />
          </svg>

          {/* Centered Score Label */}
          <div className="gauge-center-content">
            <span className="gauge-score-number">{animatedScore}</span>
            <span className="gauge-score-max">/ 100</span>
          </div>
        </div>

        {/* Breakdown Sub-metrics */}
        <div className="gauge-breakdown-panel">
          <p className="gauge-desc-text">{ratingDesc}</p>

          <div className="breakdown-bars-list">
            {Object.entries(breakdown).map(([key, item]) => {
              const pct = Math.round((item.score / item.max) * 100);
              return (
                <div key={key} className="breakdown-bar-item">
                  <div className="bar-label-row">
                    <span className="bar-name">{item.label}</span>
                    <span className="bar-score">{item.score} / {item.max} ({pct}%)</span>
                  </div>
                  <div className="progress-track">
                    <div 
                      className="progress-fill" 
                      style={{ 
                        width: `${pct}%`,
                        background: pct >= 80 ? 'var(--gradient-emerald)' : pct >= 65 ? 'var(--gradient-brand)' : 'var(--accent-amber)'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .score-gauge-card {
          padding: 2rem;
          margin-bottom: 2rem;
        }

        .gauge-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-subtle);
        }

        .gauge-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .gauge-body {
          display: flex;
          align-items: center;
          gap: 3rem;
        }

        .svg-dial-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .score-dial-svg {
          transform: rotate(0deg);
        }

        .gauge-center-content {
          position: absolute;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .gauge-score-number {
          font-family: var(--font-heading);
          font-size: 3.25rem;
          font-weight: 800;
          color: #ffffff;
          line-height: 1;
          letter-spacing: -0.03em;
        }

        .gauge-score-max {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .gauge-breakdown-panel {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .gauge-desc-text {
          font-size: 0.95rem;
          line-height: 1.5;
          color: var(--text-secondary);
        }

        .breakdown-bars-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .bar-label-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.825rem;
          margin-bottom: 0.35rem;
        }

        .bar-name {
          color: var(--text-primary);
          font-weight: 500;
        }

        .bar-score {
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 0.78rem;
        }

        .progress-track {
          width: 100%;
          height: 8px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @media (max-width: 768px) {
          .gauge-body {
            flex-direction: column;
            gap: 2rem;
          }
        }
      `}</style>
    </div>
  );
}
