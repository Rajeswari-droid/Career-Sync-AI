import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, Check, Copy, Sparkles, HelpCircle } from 'lucide-react';

export default function WeakWordsTable({ weakWords = [] }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyReplacement = (id, replacementText) => {
    navigator.clipboard.writeText(replacementText);
    setCopiedId(`${id}-${replacementText}`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!weakWords || weakWords.length === 0) {
    return (
      <div className="glass-card p-4 text-center">
        <Sparkles className="text-emerald mx-auto mb-2" size={28} />
        <h4 className="text-white font-semibold">Zero Weak Phrases Detected!</h4>
        <p className="text-sm text-secondary">Your resume demonstrates strong, assertive action verbs throughout.</p>
      </div>
    );
  }

  return (
    <div className="weak-words-container glass-card">
      <div className="weak-words-header">
        <div className="weak-words-title-row">
          <div className="warning-icon-wrap">
            <AlertTriangle size={18} />
          </div>
          <div>
            <h3>Weak Words & High-Impact Replacements</h3>
            <p className="weak-words-subtitle">
              Passive and vague verbs decrease ATS impact scores. Replace these identified phrases with authoritative action verbs:
            </p>
          </div>
        </div>
        <span className="badge badge-amber">{weakWords.length} Detected</span>
      </div>

      <div className="weak-words-list">
        {weakWords.map((item, index) => (
          <div key={item.id || index} className="weak-word-item glass-card">
            <div className="weak-word-top-row">
              {/* Weak Word Phrase */}
              <div className="weak-word-phrase-badge">
                <span className="weak-tag-label">Weak Phrase</span>
                <span className="weak-phrase-text">"{item.weak}"</span>
              </div>

              <div className="arrow-divider">
                <ArrowRight size={16} />
              </div>

              {/* Recommended Replacements */}
              <div className="replacement-chips-wrap">
                <span className="replacement-tag-label">Recommended Power Verbs</span>
                <div className="chips-list">
                  {item.replacements.map((rep) => {
                    const isCopied = copiedId === `${item.id}-${rep}`;
                    return (
                      <button
                        key={rep}
                        className={`replacement-chip ${isCopied ? 'copied' : ''}`}
                        onClick={() => handleCopyReplacement(item.id, rep)}
                        title={`Click to copy "${rep}"`}
                      >
                        {isCopied ? <Check size={12} /> : <Sparkles size={12} />}
                        <span>{rep}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Context and Explanation */}
            <div className="weak-word-details-row">
              {item.contextSample && (
                <div className="context-snippet">
                  <span className="snippet-label">Detected in resume:</span>
                  <span className="snippet-text">"{item.contextSample}"</span>
                </div>
              )}
              <div className="explanation-text">
                <span className="info-dot">💡</span>
                <span>{item.explanation}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .weak-words-container {
          padding: 1.75rem;
          margin-bottom: 2rem;
        }

        .weak-words-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-subtle);
          gap: 1rem;
        }

        .weak-words-title-row {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .warning-icon-wrap {
          width: 34px;
          height: 34px;
          border-radius: var(--radius-md);
          background: rgba(245, 158, 11, 0.15);
          color: #f59e0b;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border: 1px solid rgba(245, 158, 11, 0.3);
        }

        .weak-words-subtitle {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-top: 0.25rem;
        }

        .weak-words-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .weak-word-item {
          padding: 1.25rem;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }

        .weak-word-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .weak-word-phrase-badge {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .weak-tag-label,
        .replacement-tag-label {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
          letter-spacing: 0.04em;
        }

        .weak-phrase-text {
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 700;
          color: #f87171;
          background: rgba(239, 68, 68, 0.1);
          padding: 0.25rem 0.65rem;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(239, 68, 68, 0.25);
          display: inline-block;
        }

        .arrow-divider {
          color: var(--text-muted);
        }

        .replacement-chips-wrap {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          flex: 1;
        }

        .chips-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .replacement-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.3);
          color: #6ee7b7;
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .replacement-chip:hover {
          background: rgba(16, 185, 129, 0.25);
          border-color: #10b981;
          transform: translateY(-1px);
        }

        .replacement-chip.copied {
          background: var(--accent-emerald);
          color: #ffffff;
        }

        .weak-word-details-row {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          padding-top: 0.75rem;
          border-top: 1px solid rgba(255, 255, 255, 0.04);
        }

        .context-snippet {
          font-size: 0.8rem;
          display: flex;
          gap: 0.4rem;
          flex-wrap: wrap;
        }

        .snippet-label {
          color: var(--text-muted);
          font-weight: 500;
        }

        .snippet-text {
          color: #cbd5e1;
          font-style: italic;
        }

        .explanation-text {
          font-size: 0.8rem;
          color: var(--text-secondary);
          display: flex;
          align-items: flex-start;
          gap: 0.4rem;
          line-height: 1.4;
        }

        @media (max-width: 650px) {
          .weak-word-top-row {
            flex-direction: column;
            align-items: flex-start;
          }
          .arrow-divider {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
