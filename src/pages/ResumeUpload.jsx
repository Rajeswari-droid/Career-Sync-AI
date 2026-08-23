import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Upload, FileText, CheckCircle2, AlertCircle, Sparkles, 
  ArrowRight, RefreshCw, X, Shield, FileCheck
} from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import LoadingScanner from '../components/LoadingScanner';
import PresetSelector from '../components/PresetSelector';

export default function ResumeUpload() {
  const navigate = useNavigate();
  const { uploadedFile, processUploadedResume, isAnalyzing } = useResume();

  const [selectedFile, setSelectedFile] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const validateAndSetFile = (file) => {
    setErrorMsg('');
    if (!file) return;

    // Validation: PDF or DOC/DOCX
    const validExtensions = ['.pdf', '.doc', '.docx'];
    const fileName = file.name.toLowerCase();
    const isValidType = validExtensions.some(ext => fileName.endsWith(ext)) || file.type === 'application/pdf';

    if (!isValidType) {
      setErrorMsg('Please upload a valid PDF or DOCX file.');
      return;
    }

    // Validation: Size < 10MB
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('File size exceeds the 10MB limit. Please upload a smaller file.');
      return;
    }

    setSelectedFile(file);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile && !uploadedFile) {
      setErrorMsg('Please select or upload a resume file first.');
      return;
    }

    const fileToProcess = selectedFile || {
      name: uploadedFile?.name || 'Resume.pdf',
      size: uploadedFile?.size || 150000,
      type: 'application/pdf'
    };

    await processUploadedResume(fileToProcess);
    navigate('/analysis');
  };

  const handleClearSelected = () => {
    setSelectedFile(null);
    setErrorMsg('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (isAnalyzing) {
    return (
      <div className="page-wrapper container">
        <LoadingScanner fileName={selectedFile?.name || uploadedFile?.name || 'Resume.pdf'} />
      </div>
    );
  }

  const activeDisplayFile = selectedFile || uploadedFile;

  return (
    <div className="page-wrapper container">
      <div className="upload-page-content">
        {/* Header */}
        <div className="section-header text-center">
          <span className="badge badge-indigo mb-2">
            <Sparkles size={14} /> Resume Intelligence
          </span>
          <h1 className="section-title justify-center">Upload Your Resume for AI Analysis</h1>
          <p className="section-desc mx-auto">
            Get an instant ATS score, detect weak verbs with strong replacements, identify missing technical keywords, and match with open job opportunities.
          </p>
        </div>

        {/* Upload Dropzone Container */}
        <div className="upload-box-wrapper glass-card">
          <div 
            className={`dropzone ${isDragOver ? 'dragover' : ''} ${activeDisplayFile ? 'has-file' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept=".pdf,.doc,.docx,application/pdf" 
              className="file-input-hidden" 
            />

            <div className="dropzone-icon-circle">
              <Upload size={32} />
            </div>

            <h3 className="dropzone-title">
              {activeDisplayFile ? 'Replace or Upload Another Resume' : 'Drag & Drop your resume here'}
            </h3>

            <p className="dropzone-sub">
              Supports standard <strong>PDF</strong> and <strong>DOCX</strong> (Max 10MB)
            </p>

            <button 
              type="button" 
              className="btn btn-secondary btn-sm"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
            >
              <FileText size={15} />
              <span>Browse Files</span>
            </button>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="error-alert">
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Active / Selected File Display Card */}
          {activeDisplayFile && (
            <div className="selected-file-card glass-card">
              <div className="selected-file-info">
                <div className="file-icon-wrap">
                  <FileCheck size={22} className="text-emerald" />
                </div>
                <div>
                  <h4 className="selected-file-name">{activeDisplayFile.name}</h4>
                  <p className="selected-file-size">
                    {activeDisplayFile.size ? `${(activeDisplayFile.size / 1024).toFixed(1)} KB` : '142 KB'} &bull; Ready for ATS scan
                  </p>
                </div>
              </div>

              <div className="file-card-actions">
                {selectedFile && (
                  <button 
                    type="button" 
                    className="btn btn-secondary btn-icon"
                    onClick={handleClearSelected}
                    title="Remove file"
                  >
                    <X size={16} />
                  </button>
                )}

                <button 
                  type="button" 
                  className="btn btn-primary btn-lg pulse-glow"
                  onClick={handleAnalyze}
                >
                  <Sparkles size={18} />
                  <span>Analyse Resume</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Security & Privacy Notice */}
          <div className="privacy-pill-row">
            <Shield size={14} className="text-emerald" />
            <span>Files are parsed client-side in real-time. No personal information is permanently stored.</span>
          </div>
        </div>

        {/* 1-Click Sample Presets */}
        <PresetSelector onSelect={() => navigate('/analysis')} />
      </div>

      <style>{`
        .upload-page-content {
          max-width: 840px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .upload-box-wrapper {
          width: 100%;
          padding: 2.25rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .dropzone {
          border: 2px dashed rgba(99, 102, 241, 0.35);
          background: rgba(15, 23, 42, 0.4);
          border-radius: var(--radius-lg);
          padding: 3rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 1rem;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .dropzone:hover,
        .dropzone.dragover {
          border-color: var(--accent-indigo);
          background: rgba(99, 102, 241, 0.08);
          transform: translateY(-2px);
        }

        .dropzone.has-file {
          border-color: rgba(16, 185, 129, 0.4);
          padding: 2rem;
        }

        .file-input-hidden {
          display: none;
        }

        .dropzone-icon-circle {
          width: 64px;
          height: 64px;
          border-radius: var(--radius-full);
          background: var(--gradient-brand);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 20px rgba(99, 102, 241, 0.35);
        }

        .dropzone-title {
          font-size: 1.25rem;
          color: #ffffff;
        }

        .dropzone-sub {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .error-alert {
          background: rgba(239, 68, 68, 0.12);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #fca5a5;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
        }

        .selected-file-card {
          padding: 1.25rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-color: rgba(16, 185, 129, 0.3);
          background: rgba(16, 185, 129, 0.04);
          flex-wrap: wrap;
          gap: 1rem;
        }

        .selected-file-info {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .file-icon-wrap {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background: rgba(16, 185, 129, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .selected-file-name {
          font-size: 1rem;
          color: #ffffff;
          font-weight: 600;
        }

        .selected-file-size {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .file-card-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .privacy-pill-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: var(--text-muted);
          text-align: center;
        }

        @media (max-width: 650px) {
          .selected-file-card {
            flex-direction: column;
            align-items: flex-start;
          }
          .file-card-actions {
            width: 100%;
            justify-content: space-between;
          }
        }
      `}</style>
    </div>
  );
}
