import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  FileScan,
  FileText,
  FlaskConical,
  HeartPulse,
  MessageSquare,
  Pill,
  Plus,
  Send,
  Stethoscope,
  User,
} from 'lucide-react';
import { Modal } from '../components/Modal';
import { MedicalImageViewer } from '../components/MedicalImageViewer';

export const PatientEmrPage = ({
  patient,
  patientInvestigations,
  onBackToAppointments,
  onUpdatePatient,
}) => {
  const [vitalsModalOpen, setVitalsModalOpen] = useState(false);
  const [labModalOpen, setLabModalOpen] = useState(false);
  const [rxModalOpen, setRxModalOpen] = useState(false);
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [visitSummaryOpen, setVisitSummaryOpen] = useState(false);
  const [radiologyModalOpen, setRadiologyModalOpen] = useState(false);
  const [viewerInv, setViewerInv] = useState(null);

  const [vitalsDraft, setVitalsDraft] = useState(patient.vitals);
  const [consultDraft, setConsultDraft] = useState(patient.consultation);

  const [rxMed, setRxMed] = useState('');
  const [rxDose, setRxDose] = useState('');
  const [rxFreq, setRxFreq] = useState('Twice daily (BD)');
  const [rxDuration, setRxDuration] = useState('7 days');
  const [rxInst, setRxInst] = useState('After food');

  const [alertTitle, setAlertTitle] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('High');
  const [alertDesc, setAlertDesc] = useState('');

  const [noteInput, setNoteInput] = useState('');

  const handleSaveVitals = (e) => {
    e.preventDefault();
    onUpdatePatient({
      ...patient,
      vitals: { ...vitalsDraft, updatedAt: 'Updated just now' },
    });
    setVitalsModalOpen(false);
  };

  const handleSaveConsultation = (e) => {
    e.preventDefault();
    onUpdatePatient({
      ...patient,
      consultation: consultDraft,
      diagnosis: consultDraft.diagnosis,
      affectedBodyPart: consultDraft.affectedBodyPart,
      fractureDetails: consultDraft.fractureDetails,
    });
    setConsultModalOpen(false);
  };

  const handleAddPrescription = (e) => {
    e.preventDefault();
    if (!rxMed.trim()) return;
    const item = {
      id: `rx-${Date.now()}`,
      medication: rxMed.trim(),
      dosage: rxDose.trim() || 'Standard',
      frequency: rxFreq,
      duration: rxDuration,
      instructions: rxInst,
    };
    onUpdatePatient({
      ...patient,
      prescriptions: [...patient.prescriptions, item],
    });
    setRxMed('');
    setRxDose('');
  };

  const handleRemovePrescription = (id) => {
    onUpdatePatient({
      ...patient,
      prescriptions: patient.prescriptions.filter((p) => p.id !== id),
    });
  };

  const handleAddAlert = (e) => {
    e.preventDefault();
    if (!alertTitle.trim()) return;
    const newAlert = {
      id: `al-${Date.now()}`,
      title: alertTitle.trim(),
      severity: alertSeverity,
      description: alertDesc.trim() || 'Clinical review requested.',
      createdAt: 'Dec 24, 2026 · Just now',
      createdBy: 'Dr. Ashraf M.',
    };
    onUpdatePatient({
      ...patient,
      alerts: [newAlert, ...patient.alerts],
    });
    setAlertTitle('');
    setAlertDesc('');
    setAlertModalOpen(false);
  };

  const handleSendNote = (e) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    onUpdatePatient({
      ...patient,
      notes: [
        ...patient.notes,
        {
          id: `note-${Date.now()}`,
          author: 'Dr. Ashraf M.',
          role: 'Orthopaedic Surgeon',
          timestamp: 'Just now',
          message: noteInput.trim(),
        },
      ],
    });
    setNoteInput('');
  };

  const timelineCards = [
    { date: 'Nov 28, 2026', title: 'Initial Consultation', detail: `${patient.affectedBodyPart} evaluation`, status: 'Completed' },
    { date: 'Dec 05, 2026', title: 'Follow-up', detail: `Pain VAS ${patient.consultation.painScore}/10 · ROM check`, status: 'Completed' },
    { date: 'Dec 19, 2026', title: 'Imaging & Lab', detail: `${patient.affectedBodyPart} X-ray & Pre-op Panel`, status: 'Completed' },
    { date: 'Dec 21, 2026', title: 'Report Review', detail: 'Radiology & pathology cleared', status: 'Completed' },
    { date: 'Dec 24, 2026', title: 'Treatment Plan', detail: patient.consultation.diagnosis, status: 'In Progress' },
    { date: patient.nextFollowUp, title: 'Next Appointment', detail: 'Orthopaedic ROM & gait review', status: 'Scheduled' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Top EMR Bar (matches Image 3) */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            style={{ borderRadius: 9999, padding: '8px 14px', background: '#ffffff' }}
            onClick={onBackToAppointments}
          >
            <ArrowLeft size={14} />
            Back to Appointments
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="avatar-circle" style={{ width: 38, height: 38, fontSize: 14 }}>
              {patient.initials[0]}
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                {patient.name}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {patient.age} Y • {patient.gender} • UHID: <strong style={{ color: 'var(--text-primary)' }}>{patient.uhid}</strong> • Blood Group:{' '}
                <strong style={{ color: 'var(--teal-600)' }}>{patient.bloodGroup}</strong>
              </div>
            </div>
          </div>
        </div>

        <span className="badge badge-blue" style={{ padding: '7px 14px', fontSize: 12 }}>
          Orthopaedics &amp; Surgeries EMR
        </span>
      </div>

      {/* Three-Column EMR Layout (matches Image 3) */}
      <div
        className="emr-main-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(250px, 0.9fr) minmax(0, 1.85fr) minmax(250px, 0.9fr)',
          gap: 16,
          alignItems: 'start',
        }}
      >
        {/* LEFT COLUMN: Vitals, Laboratory, Prescription */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Vitals – Today */}
          <div
            className="card"
            onClick={() => {
              setVitalsDraft(patient.vitals);
              setVitalsModalOpen(true);
            }}
            style={{ cursor: 'pointer', padding: '16px' }}
            title="Click to enter or update vitals"
          >
            <div className="card-header" style={{ marginBottom: 12 }}>
              <div className="card-title-group">
                <HeartPulse size={16} color="#0d9488" />
                <h2 className="card-title" style={{ fontSize: 14.5 }}>Vitals – Today</h2>
              </div>
              <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Dec 24, 2026</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
              {[
                { label: 'Blood Pressure', val: patient.vitals.bp },
                { label: 'Pulse', val: `${patient.vitals.pulse} bpm` },
                { label: 'Weight', val: patient.vitals.weight },
                { label: 'Temperature', val: patient.vitals.temperature },
                { label: 'BMI', val: patient.vitals.bmi },
                { label: 'SpO2', val: patient.vitals.spo2 },
              ].map((v) => (
                <div
                  key={v.label}
                  style={{
                    padding: '9px 10px',
                    borderRadius: 10,
                    background: '#f8fafc',
                    border: '1px solid #edf2f7',
                  }}
                >
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{v.label}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', marginTop: 2 }}>
                    {v.val}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Laboratory */}
          <div
            className="card"
            onClick={() => setLabModalOpen(true)}
            style={{ cursor: 'pointer', padding: '16px' }}
            title="Click to open laboratory investigation details"
          >
            <div className="card-header" style={{ marginBottom: 12 }}>
              <div className="card-title-group">
                <FlaskConical size={16} color="#0284c7" />
                <h2 className="card-title" style={{ fontSize: 14.5 }}>Laboratory</h2>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {patient.labs.slice(0, 3).map((lab) => (
                <div
                  key={lab.id}
                  style={{
                    padding: '9px 11px',
                    borderRadius: 10,
                    background: '#f8fafc',
                    border: '1px solid #edf2f7',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>{lab.testName}</span>
                    <span className={`badge ${lab.status === 'Flagged' ? 'badge-red' : 'badge-green'}`} style={{ fontSize: 10.5, padding: '2px 7px' }}>
                      {lab.value}
                    </span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                    Ref: {lab.referenceRange}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prescription */}
          <div
            className="card"
            onClick={() => setRxModalOpen(true)}
            style={{ cursor: 'pointer', padding: '16px' }}
            title="Click to manage prescriptions"
          >
            <div className="card-header" style={{ marginBottom: 12 }}>
              <div className="card-title-group">
                <Pill size={16} color="#16a34a" />
                <h2 className="card-title" style={{ fontSize: 14.5 }}>Prescription</h2>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {patient.prescriptions.map((rx) => (
                <div
                  key={rx.id}
                  style={{
                    padding: '9px 11px',
                    borderRadius: 10,
                    background: '#f8fafc',
                    border: '1px solid #edf2f7',
                  }}
                >
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                    {rx.medication}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>
                    {rx.frequency} • {rx.duration}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CENTRE COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* TODAY CONSULTATION FORM Card */}
          <div className="card" style={{ padding: '16px 20px' }}>
            <div className="card-header" style={{ marginBottom: 14 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                TODAY CONSULTATION FORM
              </span>
              <button
                type="button"
                className="btn btn-sm"
                style={{ borderRadius: 9999, background: '#0284c7', color: '#ffffff', padding: '7px 14px' }}
                onClick={() => {
                  setConsultDraft(patient.consultation);
                  setConsultModalOpen(true);
                }}
              >
                <Stethoscope size={14} />
                Today Consultation
              </button>
            </div>

            <div
              className="emr-grid-4"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: 12,
                paddingBottom: 12,
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Patient</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 2 }}>{patient.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{patient.uhid}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Doctor</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 2 }}>{patient.consultation.doctor}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Orthopaedics &amp; Surgeries</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Appointments</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 2 }}>09:00 AM</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Affected Body Part</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 2 }}>{patient.consultation.affectedBodyPart}</div>
              </div>
            </div>

            {/* Orthopaedic Examination Inline Summary */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: 10,
                marginTop: 12,
                fontSize: 12.5,
              }}
            >
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Pain Score:</span>{' '}
                <strong>{patient.consultation.painScore} / 10</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Range of Motion:</span>{' '}
                <strong>{patient.consultation.rangeOfMotion}</strong>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <span style={{ color: 'var(--text-muted)' }}>Fracture / Injury Details:</span>{' '}
                <strong>{patient.consultation.fractureDetails}</strong>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <span style={{ color: 'var(--text-muted)' }}>Diagnosis &amp; Treatment Plan:</span>{' '}
                <strong>{patient.consultation.diagnosis}</strong> — {patient.consultation.treatmentPlan}
              </div>
            </div>
          </div>

          {/* Consultation Timeline (3x2 Grid matching Image 3) */}
          <div className="card" style={{ padding: '16px 20px' }}>
            <div className="card-header" style={{ marginBottom: 12 }}>
              <div className="card-title-group">
                <Calendar size={16} color="#0284c7" />
                <h2 className="card-title" style={{ fontSize: 15 }}>Consultation Timeline</h2>
              </div>
            </div>
            <div className="emr-grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
              {timelineCards.map((tc, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '11px 12px',
                    borderRadius: 12,
                    background: '#f8fafc',
                    border: '1px solid #edf2f7',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{tc.date}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginTop: 2 }}>
                      {tc.title}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>
                      {tc.detail}
                    </div>
                  </div>
                  <div>
                    <span
                      className={`badge ${
                        tc.status === 'Completed'
                          ? 'badge-green'
                          : tc.status === 'In Progress'
                          ? 'badge-blue'
                          : 'badge-teal'
                      }`}
                      style={{ fontSize: 11, padding: '3px 9px' }}
                    >
                      {tc.status === 'Completed' ? <CheckCircle2 size={11} /> : <Clock size={11} />}
                      {tc.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Metric Cards Row (matches Image 3) */}
          <div className="emr-grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12 }}>
            {[
              { val: patient.totalVisits, label: 'Total Visits' },
              { val: patient.doctorConsultations, label: 'Doctor Consultations' },
              { val: patient.investigationsCompleted, label: 'Investigations' },
              { val: patient.reportsReviewed, label: 'Reports Reviewed' },
            ].map((m) => (
              <div
                key={m.label}
                style={{
                  background: '#f0f7ff',
                  border: '1px solid #dbeafe',
                  borderRadius: 14,
                  padding: '14px 10px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>{m.val}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{m.label}</div>
              </div>
            ))}
          </div>

          {/* Bottom 2-Column Row: Next Appointment (green card) + Messenger / Clinical Notes */}
          <div className="emr-grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 14 }}>
            <div
              style={{
                background: 'var(--bg-pastel-green)',
                border: '1px solid #bbf7d0',
                borderRadius: 16,
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Calendar size={16} color="#16a34a" />
                <strong style={{ fontSize: 14, color: 'var(--text-primary)' }}>Next Appointment</strong>
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--green-600)' }}>
                {patient.nextFollowUp}
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                Follow-up with <strong>{patient.assignedDoctor}</strong> for {patient.affectedBodyPart} ROM &amp; radiograph review.
              </div>
            </div>

            <div className="card" style={{ padding: '16px' }}>
              <div className="card-header" style={{ marginBottom: 10 }}>
                <div className="card-title-group">
                  <MessageSquare size={15} color="#0284c7" />
                  <h2 className="card-title" style={{ fontSize: 14 }}>Clinical Notes &amp; Messenger</h2>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 90, overflowY: 'auto', marginBottom: 10 }}>
                {patient.notes.map((n) => (
                  <div key={n.id} style={{ fontSize: 12, color: 'var(--text-secondary)', background: '#f8fafc', padding: '6px 9px', borderRadius: 8 }}>
                    <strong style={{ color: 'var(--teal-600)' }}>{n.author}:</strong> {n.message}
                  </div>
                ))}
              </div>
              <form onSubmit={handleSendNote} style={{ display: 'flex', gap: 6 }}>
                <input
                  className="input"
                  style={{ padding: '7px 10px', fontSize: 12.5 }}
                  placeholder="Type clinical note..."
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                />
                <button type="submit" className="btn btn-soft-blue btn-sm" aria-label="Send note">
                  <Send size={13} />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Higher Alerts, Visit Summary, Radiology */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Higher Alerts */}
          <div className="card" style={{ padding: '16px' }}>
            <div className="card-header" style={{ marginBottom: 12 }}>
              <div className="card-title-group">
                <AlertTriangle size={16} color="#dc2626" />
                <h2 className="card-title" style={{ fontSize: 14.5 }}>Higher Alerts</h2>
              </div>
              <button type="button" className="btn btn-soft-green btn-sm" onClick={() => setAlertModalOpen(true)}>
                <Plus size={13} />
                Add Alert
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {patient.alerts.length === 0 && (
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>No active alerts.</div>
              )}
              {patient.alerts.map((al) => (
                <div
                  key={al.id}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: al.severity === 'High' ? 'var(--bg-soft-red)' : 'var(--bg-soft-blue)',
                    border: '1px solid',
                    borderColor: al.severity === 'High' ? '#fecaca' : '#dbeafe',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <AlertTriangle size={14} color={al.severity === 'High' ? '#dc2626' : '#2563eb'} style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 700, color: al.severity === 'High' ? 'var(--red-600)' : 'var(--blue-600)' }}>
                        {al.title}
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 3 }}>
                        {al.description}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visit Summary */}
          <div className="card" style={{ padding: '16px' }}>
            <div className="card-header" style={{ marginBottom: 10 }}>
              <div className="card-title-group">
                <FileText size={16} color="#0284c7" />
                <h2 className="card-title" style={{ fontSize: 14.5 }}>Visit Summary</h2>
              </div>
            </div>
            <p style={{ margin: '0 0 14px', fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              {patient.age}{patient.gender[0]} with {patient.diagnosis}. {patient.consultation.treatmentPlan}
            </p>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', borderRadius: 9999 }}
              onClick={() => setVisitSummaryOpen(true)}
            >
              View Details
            </button>
          </div>

          {/* Radiology */}
          <div
            className="card"
            onClick={() => setRadiologyModalOpen(true)}
            style={{ cursor: 'pointer', padding: '16px' }}
            title="Click to open radiology reports"
          >
            <div className="card-header" style={{ marginBottom: 12 }}>
              <div className="card-title-group">
                <FileScan size={16} color="#0d9488" />
                <h2 className="card-title" style={{ fontSize: 14.5 }}>Radiology</h2>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {patientInvestigations.map((inv) => (
                <div
                  key={inv.id}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: '#f8fafc',
                    border: '1px solid #edf2f7',
                  }}
                >
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                    {inv.category} ({inv.affectedBodyPart})
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 3 }}>
                    {inv.reportSummary}
                  </div>
                </div>
              ))}
              {patientInvestigations.length === 0 && (
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>No imaging studies on record yet.</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modals for all interactive EMR actions */}
      <Modal open={vitalsModalOpen} onClose={() => setVitalsModalOpen(false)} title={`Update Vitals — ${patient.name}`} subtitle={`UHID: ${patient.uhid}`}>
        <form onSubmit={handleSaveVitals} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-grid-2">
            <div className="form-field">
              <label className="form-label">Blood Pressure</label>
              <input className="input" value={vitalsDraft.bp} onChange={(e) => setVitalsDraft({ ...vitalsDraft, bp: e.target.value })} />
            </div>
            <div className="form-field">
              <label className="form-label">Pulse (bpm)</label>
              <input type="number" className="input" value={vitalsDraft.pulse} onChange={(e) => setVitalsDraft({ ...vitalsDraft, pulse: Number(e.target.value) })} />
            </div>
            <div className="form-field">
              <label className="form-label">Temperature</label>
              <input className="input" value={vitalsDraft.temperature} onChange={(e) => setVitalsDraft({ ...vitalsDraft, temperature: e.target.value })} />
            </div>
            <div className="form-field">
              <label className="form-label">Weight</label>
              <input className="input" value={vitalsDraft.weight} onChange={(e) => setVitalsDraft({ ...vitalsDraft, weight: e.target.value })} />
            </div>
            <div className="form-field">
              <label className="form-label">BMI</label>
              <input className="input" value={vitalsDraft.bmi} onChange={(e) => setVitalsDraft({ ...vitalsDraft, bmi: e.target.value })} />
            </div>
            <div className="form-field">
              <label className="form-label">SpO2</label>
              <input className="input" value={vitalsDraft.spo2} onChange={(e) => setVitalsDraft({ ...vitalsDraft, spo2: e.target.value })} />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setVitalsModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-teal">Save Vitals</button>
          </div>
        </form>
      </Modal>

      <Modal
        open={labModalOpen}
        onClose={() => setLabModalOpen(false)}
        title={`Laboratory Investigations — ${patient.name}`}
        subtitle={`UHID: ${patient.uhid}`}
        footer={<button type="button" className="btn btn-teal" onClick={() => setLabModalOpen(false)}>Close</button>}
      >
        <div className="table-wrap">
          <table className="clinical-table">
            <thead>
              <tr>
                <th>Test Name</th>
                <th>Observed Value</th>
                <th>Reference Range</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {patient.labs.map((lab) => (
                <tr key={lab.id}>
                  <td style={{ fontWeight: 600 }}>{lab.testName}</td>
                  <td style={{ fontWeight: 700 }}>{lab.value}</td>
                  <td>{lab.referenceRange}</td>
                  <td>{lab.date}</td>
                  <td><span className={`badge ${lab.status === 'Flagged' ? 'badge-red' : 'badge-green'}`}>{lab.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal>

      <Modal open={rxModalOpen} onClose={() => setRxModalOpen(false)} large title={`Prescription Management — ${patient.name}`} subtitle={`UHID: ${patient.uhid}`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="table-wrap">
            <table className="clinical-table">
              <thead>
                <tr>
                  <th>Medication</th>
                  <th>Frequency</th>
                  <th>Duration</th>
                  <th>Instructions</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {patient.prescriptions.map((rx) => (
                  <tr key={rx.id}>
                    <td style={{ fontWeight: 600 }}>{rx.medication}</td>
                    <td>{rx.frequency}</td>
                    <td>{rx.duration}</td>
                    <td>{rx.instructions}</td>
                    <td>
                      <button type="button" className="btn btn-soft-red btn-sm" onClick={() => handleRemovePrescription(rx.id)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form onSubmit={handleAddPrescription} style={{ padding: 14, borderRadius: 12, background: 'var(--bg-subtle)', border: '1px solid var(--border-light)' }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Add New Medication</div>
            <div className="form-grid-2">
              <input className="input" placeholder="Medication name (e.g. Tab. Paracetamol 650 mg)" value={rxMed} onChange={(e) => setRxMed(e.target.value)} required />
              <input className="input" placeholder="Dosage (e.g. 650 mg)" value={rxDose} onChange={(e) => setRxDose(e.target.value)} />
              <input className="input" placeholder="Frequency" value={rxFreq} onChange={(e) => setRxFreq(e.target.value)} />
              <input className="input" placeholder="Duration" value={rxDuration} onChange={(e) => setRxDuration(e.target.value)} />
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
              <input className="input" placeholder="Instructions" value={rxInst} onChange={(e) => setRxInst(e.target.value)} />
              <button type="submit" className="btn btn-teal">Add Medication</button>
            </div>
          </form>
        </div>
      </Modal>

      <Modal open={consultModalOpen} onClose={() => setConsultModalOpen(false)} large title={`Orthopaedic Consultation Form — ${patient.name}`} subtitle={`${patient.uhid} · ${patient.consultation.doctor}`}>
        <form onSubmit={handleSaveConsultation} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-grid-2">
            <div className="form-field">
              <label className="form-label">Affected Body Part</label>
              <input className="input" value={consultDraft.affectedBodyPart} onChange={(e) => setConsultDraft({ ...consultDraft, affectedBodyPart: e.target.value })} />
            </div>
            <div className="form-field">
              <label className="form-label">Pain Score (0–10)</label>
              <input type="number" min={0} max={10} className="input" value={consultDraft.painScore} onChange={(e) => setConsultDraft({ ...consultDraft, painScore: Number(e.target.value) })} />
            </div>
            <div className="form-field">
              <label className="form-label">Range of Motion</label>
              <input className="input" value={consultDraft.rangeOfMotion} onChange={(e) => setConsultDraft({ ...consultDraft, rangeOfMotion: e.target.value })} />
            </div>
            <div className="form-field">
              <label className="form-label">Fracture / Injury Details</label>
              <input className="input" value={consultDraft.fractureDetails} onChange={(e) => setConsultDraft({ ...consultDraft, fractureDetails: e.target.value })} />
            </div>
          </div>
          <div className="form-field">
            <label className="form-label">Chief Complaint</label>
            <textarea className="textarea" rows={2} value={consultDraft.chiefComplaint} onChange={(e) => setConsultDraft({ ...consultDraft, chiefComplaint: e.target.value })} />
          </div>
          <div className="form-field">
            <label className="form-label">Orthopaedic Diagnosis</label>
            <input className="input" value={consultDraft.diagnosis} onChange={(e) => setConsultDraft({ ...consultDraft, diagnosis: e.target.value })} />
          </div>
          <div className="form-field">
            <label className="form-label">Treatment &amp; Rehabilitation Plan</label>
            <textarea className="textarea" rows={3} value={consultDraft.treatmentPlan} onChange={(e) => setConsultDraft({ ...consultDraft, treatmentPlan: e.target.value })} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setConsultModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-teal">Save Consultation</button>
          </div>
        </form>
      </Modal>

      <Modal open={alertModalOpen} onClose={() => setAlertModalOpen(false)} title={`Add Clinical Alert — ${patient.name}`}>
        <form onSubmit={handleAddAlert} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-field">
            <label className="form-label">Alert Title</label>
            <input className="input" required placeholder="e.g., Allergy to NSAIDs / DVT Risk" value={alertTitle} onChange={(e) => setAlertTitle(e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Severity</label>
            <select className="select" value={alertSeverity} onChange={(e) => setAlertSeverity(e.target.value)}>
              <option value="High">High</option>
              <option value="Moderate">Moderate</option>
            </select>
          </div>
          <div className="form-field">
            <label className="form-label">Clinical Instructions</label>
            <textarea className="textarea" rows={3} placeholder="Actionable guidance for care team..." value={alertDesc} onChange={(e) => setAlertDesc(e.target.value)} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setAlertModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-soft-red">Add Alert</button>
          </div>
        </form>
      </Modal>

      <Modal
        open={visitSummaryOpen}
        onClose={() => setVisitSummaryOpen(false)}
        title={`Complete Visit Summary — ${patient.name}`}
        subtitle={`UHID: ${patient.uhid} · ${patient.consultation.date}`}
        footer={<button type="button" className="btn btn-teal" onClick={() => setVisitSummaryOpen(false)}>Close</button>}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <User size={16} color="#0d9488" />
            <strong>Attending Surgeon:</strong> {patient.assignedDoctor}
          </div>
          <div><strong>Chief Complaint:</strong> {patient.consultation.chiefComplaint}</div>
          <div><strong>Diagnosis:</strong> {patient.consultation.diagnosis}</div>
          <div><strong>Range of Motion:</strong> {patient.consultation.rangeOfMotion}</div>
          <div><strong>Pain Score:</strong> {patient.consultation.painScore} / 10</div>
          <div><strong>Treatment Plan:</strong> {patient.consultation.treatmentPlan}</div>
          <div><strong>Medical History:</strong> {patient.medicalHistory.join(', ')}</div>
          <div><strong>Next Scheduled Follow-up:</strong> {patient.nextFollowUp}</div>
        </div>
      </Modal>

      <Modal
        open={radiologyModalOpen}
        onClose={() => setRadiologyModalOpen(false)}
        large
        title={`Radiology & Imaging Reports — ${patient.name}`}
        subtitle={`UHID: ${patient.uhid}`}
        footer={<button type="button" className="btn btn-teal" onClick={() => setRadiologyModalOpen(false)}>Close</button>}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {patientInvestigations.map((inv) => (
            <div
              key={inv.id}
              style={{
                padding: 14,
                borderRadius: 12,
                border: '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{inv.category} — {inv.investigationType}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 3 }}>
                  Body Part: {inv.affectedBodyPart} · {inv.requestedDate}
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 5 }}>{inv.reportSummary}</div>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setRadiologyModalOpen(false);
                  setViewerInv(inv);
                }}
              >
                Open Viewer
              </button>
            </div>
          ))}
        </div>
      </Modal>

      <MedicalImageViewer investigation={viewerInv} onClose={() => setViewerInv(null)} />
    </div>
  );
};
