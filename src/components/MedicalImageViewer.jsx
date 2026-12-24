import { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ZoomIn, ZoomOut } from 'lucide-react';
import { Modal } from './Modal';
import { downloadInvestigationReport } from '../utils/downloadReport';

const RadiographSvg = ({ slide, index }) => {
  if (slide.modality === 'Laboratory') {
    return (
      <svg viewBox="0 0 560 320" width="100%" height="100%" style={{ background: '#f8fbff', borderRadius: 12 }}>
        <rect x="20" y="18" width="520" height="284" rx="10" fill="#ffffff" stroke="#dbeafe" strokeWidth="1.5" />
        <rect x="20" y="18" width="520" height="44" rx="10" fill="#eff6ff" />
        <text x="38" y="45" fill="#0f172a" fontSize="14" fontWeight="700">
          BloomLife Clinical Pathology — {slide.label}
        </text>
        <text x="38" y="85" fill="#64748b" fontSize="11" fontWeight="600">PARAMETER</text>
        <text x="275" y="85" fill="#64748b" fontSize="11" fontWeight="600">OBSERVED VALUE</text>
        <text x="415" y="85" fill="#64748b" fontSize="11" fontWeight="600">STATUS</text>
        <line x1="36" y1="95" x2="524" y2="95" stroke="#e2ebf3" />
        {index === 0 ? (
          <>
            <text x="38" y="122" fill="#0f172a" fontSize="12.5" fontWeight="600">25-OH Vitamin D (Total)</text>
            <text x="275" y="122" fill="#dc2626" fontSize="12.5" fontWeight="700">24.0 ng/mL</text>
            <rect x="415" y="108" width="76" height="20" rx="10" fill="#fef2f2" />
            <text x="428" y="122" fill="#dc2626" fontSize="11" fontWeight="600">Insufficient</text>

            <text x="38" y="160" fill="#0f172a" fontSize="12.5" fontWeight="600">Serum Calcium (Corrected)</text>
            <text x="275" y="160" fill="#0f172a" fontSize="12.5" fontWeight="600">9.2 mg/dL</text>
            <rect x="415" y="146" width="64" height="20" rx="10" fill="#dcfce7" />
            <text x="429" y="160" fill="#16a34a" fontSize="11" fontWeight="600">Normal</text>

            <text x="38" y="198" fill="#0f172a" fontSize="12.5" fontWeight="600">Alkaline Phosphatase (ALP)</text>
            <text x="275" y="198" fill="#0f172a" fontSize="12.5" fontWeight="600">78 U/L</text>
            <rect x="415" y="184" width="64" height="20" rx="10" fill="#dcfce7" />
            <text x="429" y="198" fill="#16a34a" fontSize="11" fontWeight="600">Normal</text>
          </>
        ) : (
          <>
            <text x="38" y="122" fill="#0f172a" fontSize="12.5" fontWeight="600">Hemoglobin (Hb)</text>
            <text x="275" y="122" fill="#0f172a" fontSize="12.5" fontWeight="600">12.6 g/dL</text>
            <rect x="415" y="108" width="64" height="20" rx="10" fill="#dcfce7" />
            <text x="429" y="122" fill="#16a34a" fontSize="11" fontWeight="600">Normal</text>

            <text x="38" y="160" fill="#0f172a" fontSize="12.5" fontWeight="600">Platelet Count</text>
            <text x="275" y="160" fill="#0f172a" fontSize="12.5" fontWeight="600">2.65 L/µL</text>
            <rect x="415" y="146" width="64" height="20" rx="10" fill="#dcfce7" />
            <text x="429" y="160" fill="#16a34a" fontSize="11" fontWeight="600">Normal</text>

            <text x="38" y="198" fill="#0f172a" fontSize="12.5" fontWeight="600">Prothrombin Time (INR)</text>
            <text x="275" y="198" fill="#0f172a" fontSize="12.5" fontWeight="600">11.8 s (INR 1.01)</text>
            <rect x="415" y="184" width="64" height="20" rx="10" fill="#dcfce7" />
            <text x="429" y="198" fill="#16a34a" fontSize="11" fontWeight="600">Cleared</text>
          </>
        )}
        <text x="38" y="268" fill="#64748b" fontSize="11">
          Verified electronically · BloomLife Orthopaedics Diagnostics
        </text>
      </svg>
    );
  }

  const isKnee = slide.bodyPart.toLowerCase().includes('knee') || slide.bodyPart.toLowerCase().includes('patell') || slide.bodyPart.toLowerCase().includes('menisc');
  const isSpine = slide.bodyPart.toLowerCase().includes('spine') || slide.bodyPart.toLowerCase().includes('l4') || slide.bodyPart.toLowerCase().includes('l3') || slide.bodyPart.toLowerCase().includes('l1');

  return (
    <svg viewBox="0 0 560 320" width="100%" height="100%" style={{ background: '#0f1c2e', borderRadius: 12 }}>
      <defs>
        <radialGradient id={`glow-${slide.id}`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0b1524" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="560" height="320" rx="12" fill={`url(#glow-${slide.id})`} />
      <line x1="28" y1="24" x2="28" y2="296" stroke="#38bdf8" strokeOpacity="0.25" strokeDasharray="3 4" />
      <line x1="532" y1="24" x2="532" y2="296" stroke="#38bdf8" strokeOpacity="0.25" strokeDasharray="3 4" />
      <text x="20" y="26" fill="#7dd3fc" fontSize="10.5" fontWeight="600" fontFamily="monospace">
        BLH-DICOM · {slide.modality.toUpperCase()} · {slide.viewType}
      </text>
      <text x="430" y="26" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
        SLIDE #{index + 1}
      </text>

      {isKnee && (
        <g transform="translate(280,160)">
          <path
            d={index === 1 ? 'M-35,-120 L-32,-25 Q-35,0 -10,6 Q15,10 30,-10 L26,-120 Z' : 'M-42,-120 L-38,-22 Q-42,2 -14,4 Q0,2 0,-6 Q0,2 14,4 Q42,2 38,-22 L42,-120 Z'}
            fill="#cbd5e1"
            fillOpacity="0.24"
            stroke="#e2e8f0"
            strokeWidth="2.2"
          />
          <path
            d={index === 1 ? 'M-30,26 Q0,18 32,26 L28,125 L-26,125 Z' : 'M-40,22 Q0,14 40,22 L34,125 L-34,125 Z'}
            fill="#cbd5e1"
            fillOpacity="0.22"
            stroke="#e2e8f0"
            strokeWidth="2.2"
          />
          <rect x="-32" y="6" width="64" height="10" rx="3" fill="#38bdf8" fillOpacity="0.45" stroke="#7dd3fc" strokeWidth="1.5" />
          <circle cx="0" cy="-2" r="24" fill="none" stroke="#2dd4bf" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="36" y="-8" fill="#5eead4" fontSize="10" fontFamily="monospace">
            ROI: {slide.bodyPart}
          </text>
        </g>
      )}

      {isSpine && (
        <g transform="translate(280,160)">
          {[-90, -45, 0, 45, 90].map((yPos, i) => (
            <g key={yPos}>
              <rect
                x="-38"
                y={yPos - 16}
                width="76"
                height="30"
                rx="5"
                fill="#cbd5e1"
                fillOpacity={i === 2 ? '0.32' : '0.2'}
                stroke={i === 2 ? '#5eead4' : '#e2e8f0'}
                strokeWidth={i === 2 ? '2.2' : '1.6'}
              />
              <rect x="44" y={yPos - 8} width="24" height="14" rx="4" fill="#94a3b8" fillOpacity="0.28" stroke="#cbd5e1" strokeWidth="1.2" />
            </g>
          ))}
          <line x1="40" y1="-110" x2="40" y2="115" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 3" />
          <circle cx="28" cy="0" r="20" fill="none" stroke="#2dd4bf" strokeWidth="1.6" />
          <text x="78" y="4" fill="#5eead4" fontSize="10" fontFamily="monospace">
            L4-L5 Level
          </text>
        </g>
      )}

      {!isKnee && !isSpine && (
        <g transform="translate(280,160)">
          <path d="M-24,-120 L-20,120 M24,-120 L20,120" stroke="#e2e8f0" strokeWidth="2.5" />
          <rect x="-18" y="-115" width="36" height="230" rx="8" fill="#cbd5e1" fillOpacity="0.18" />
          <rect x="-5" y="-110" width="10" height="220" rx="4" fill="#38bdf8" fillOpacity="0.55" stroke="#7dd3fc" strokeWidth="1.5" />
          <ellipse cx="0" cy="4" rx="34" ry="18" fill="none" stroke="#2dd4bf" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="42" y="8" fill="#5eead4" fontSize="10" fontFamily="monospace">
            Alignment &amp; Callus
          </text>
        </g>
      )}

      <text x="20" y="302" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
        WL: 400 · WW: 1800 · {slide.bodyPart}
      </text>
    </svg>
  );
};

export const MedicalImageViewer = ({ investigation, onClose }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  if (!investigation) return null;

  const slides = investigation.slides;
  const currentSlide = slides[slideIndex] || slides[0];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <Modal
      open={Boolean(investigation)}
      onClose={() => {
        setSlideIndex(0);
        setZoomed(false);
        onClose();
      }}
      large
      title={`${investigation.category} Medical Imaging Viewer — ${investigation.patientName}`}
      subtitle={`UHID: ${investigation.uhid} · ${investigation.affectedBodyPart} · ${investigation.investigationType}`}
      footer={
        <>
          <button
            type="button"
            className="btn btn-soft-blue"
            onClick={() => downloadInvestigationReport(investigation)}
          >
            <Download size={15} />
            Download Report
          </button>
          <button type="button" className="btn btn-teal" onClick={onClose}>
            Done
          </button>
        </>
      }
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.55fr) minmax(0, 1fr)', gap: 18 }}>
        <div>
          <div
            style={{
              position: 'relative',
              borderRadius: 14,
              overflow: 'hidden',
              border: '1px solid var(--border-light)',
              background: currentSlide.modality === 'Laboratory' ? '#f8fbff' : '#0f1c2e',
              height: 320,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                transform: zoomed ? 'scale(1.18)' : 'scale(1)',
                transition: 'transform 0.25s ease',
              }}
            >
              <RadiographSvg slide={currentSlide} index={slideIndex} />
            </div>

            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                background: 'rgba(255,255,255,0.9)',
                border: '1px solid var(--border-light)',
                borderRadius: 8,
                padding: '6px 9px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11.5,
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              {zoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
              {zoomed ? '100%' : 'Zoom'}
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 12,
              gap: 10,
            }}
          >
            <button type="button" className="btn btn-secondary btn-sm" onClick={handlePrev}>
              <ChevronLeft size={15} />
              Previous
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 8,
                    border: '1px solid',
                    borderColor: idx === slideIndex ? 'var(--teal-600)' : 'var(--border-light)',
                    background: idx === slideIndex ? 'var(--bg-soft-teal)' : '#ffffff',
                    color: idx === slideIndex ? 'var(--teal-600)' : 'var(--text-muted)',
                    fontSize: 11.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Slide {idx + 1}
                </button>
              ))}
            </div>

            <button type="button" className="btn btn-secondary btn-sm" onClick={handleNext}>
              Next
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-subtle)', border: '1px solid var(--border-light)' }}>
            <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Active Series / View
            </div>
            <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-primary)', marginTop: 4 }}>
              {currentSlide.label}
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
              <span className="badge badge-blue">{currentSlide.viewType}</span>
              <span className="badge badge-teal">{currentSlide.bodyPart}</span>
            </div>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-soft-teal)', border: '1px solid #ccfbf1' }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--teal-600)', textTransform: 'uppercase' }}>
              Sample Clinical Findings
            </div>
            <p style={{ margin: '6px 0 0', fontSize: 13, lineHeight: 1.55, color: 'var(--text-primary)' }}>
              {currentSlide.findings}
            </p>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: '#ffffff', border: '1px solid var(--border-light)' }}>
            <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Overall Radiologist Impression
            </div>
            <p style={{ margin: '6px 0 0', fontSize: 12.5, lineHeight: 1.5, color: 'var(--text-secondary)' }}>
              {investigation.reportSummary}
            </p>
            <div style={{ marginTop: 10, fontSize: 11.5, color: 'var(--text-muted)' }}>
              Reported by: <strong>{investigation.radiologist}</strong>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
