import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BedDouble,
  Calendar,
  FileScan,
  FileText,
  Scissors,
  Stethoscope,
  User,
  Zap,
} from 'lucide-react';
import { Modal } from '../components/Modal';

export const DashboardPage = ({
  patients,
  appointments,
  surgeries,
  investigations,
  admissions,
  onNavigate,
  onOpenEmr,
}) => {
  const [admissionsOpen, setAdmissionsOpen] = useState(false);

  const currentPatient = appointments.find((a) => a.status === 'In Consultation') || appointments[0];
  const waitingPatients = appointments.filter((a) => a.status === 'Waiting');
  const nextPatient = waitingPatients[0];

  const pendingReportsCount = investigations.filter(
    (inv) => inv.status === 'Pending' || inv.status === 'In Progress'
  ).length;
  const scheduledSurgeriesCount = surgeries.filter((s) => s.status !== 'Completed').length;

  const allAlerts = patients.flatMap((p) =>
    p.alerts.map((al) => ({ ...al, patientName: p.name, uhid: p.uhid, patientId: p.id }))
  );

  // Donut chart segments (soft pastel blue, mint, sky, light slate)
  const overviewSlices = [
    { label: 'Fracture & Trauma', pct: 42, color: '#7dd3fc' },
    { label: 'Joint Replacement', pct: 24, color: '#99f6e4' },
    { label: 'Arthroscopy', pct: 18, color: '#bbf7d0' },
    { label: 'Spine & Others', pct: 16, color: '#bfdbfe' },
  ];

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  let cumulativePct = 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Top Greeting Row (matches Image 1 directly on page background) */}
      <div
        className="dashboard-greeting-row"
        style={{
          alignItems: 'center',
          gap: 16,
          paddingTop: 4,
        }}
      >
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: '#b91c1c', opacity: 0.75 }}>
            Thursday, December 24, 2026 &nbsp;
            <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>04:06 PM</span>
          </div>
          <h1 style={{ margin: '3px 0 2px', fontSize: 25, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            Good Afternoon, Dr. Ashraf M.
          </h1>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>
            Orthopaedic Surgeon
          </div>
        </div>

        {/* Right: Single white pill bar with Current Patient | Next Patient | Waiting Patients + Admissions Button */}
        <div className="dashboard-header-actions">
          <div
            className="dashboard-patient-strip"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              background: '#ffffff',
              border: '1px solid var(--border-light)',
              borderRadius: 14,
              boxShadow: 'var(--shadow-card)',
              padding: '10px 16px',
              gap: 18,
            }}
          >
            {currentPatient && (
              <button
                type="button"
                onClick={() => onOpenEmr(currentPatient.patientId)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    background: 'var(--bg-soft-teal)',
                    color: 'var(--teal-600)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <User size={15} />
                </div>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--teal-600)', fontWeight: 600 }}>
                    Current patient : <strong style={{ color: 'var(--text-primary)' }}>{currentPatient.patientName}</strong>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {currentPatient.affectedBodyPart} Review
                  </div>
                </div>
              </button>
            )}

            <div style={{ width: 1, height: 30, background: 'var(--border-light)' }} />

            {nextPatient && (
              <button
                type="button"
                onClick={() => onOpenEmr(nextPatient.patientId)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div style={{ fontSize: 12, color: 'var(--red-600)', fontWeight: 600 }}>
                  Next patient : <strong style={{ color: 'var(--text-primary)' }}>{nextPatient.patientName}</strong>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  {nextPatient.affectedBodyPart} Review
                </div>
              </button>
            )}

            <div style={{ width: 1, height: 30, background: 'var(--border-light)' }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 12.5, color: 'var(--text-secondary)', fontWeight: 500 }}>Waiting Patients :</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                {String(waitingPatients.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <button type="button" className="btn btn-teal dashboard-admissions-button" onClick={() => setAdmissionsOpen(true)}>
            <BedDouble size={16} />
            Admissions ({admissions.length})
          </button>
        </div>
      </div>

      {/* 4 KPI Cards Row */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon blue"><Calendar size={20} /></div>
          <div>
            <div className="kpi-label">Today&apos;s Appointments</div>
            <div className="kpi-value">{String(appointments.length).padStart(2, '0')}</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon teal"><Scissors size={20} /></div>
          <div>
            <div className="kpi-label">Scheduled Surgeries</div>
            <div className="kpi-value">{String(scheduledSurgeriesCount).padStart(2, '0')}</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon green"><BedDouble size={20} /></div>
          <div>
            <div className="kpi-label">Inpatients to Review</div>
            <div className="kpi-value">{String(admissions.length).padStart(2, '0')}</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon red"><FileText size={20} /></div>
          <div>
            <div className="kpi-label">Pending Investigation Reports</div>
            <div className="kpi-value">{String(pendingReportsCount).padStart(2, '0')}</div>
          </div>
        </div>
      </div>

      {/* Middle 3-Column Row: Today's Appointments | Today's Surgery Schedule | Orthopaedic Patients Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 16 }}>
        {/* Card 1: Today's Appointments Timeline */}
        <div className="card">
          <div className="card-header">
            <div className="card-title-group">
              <Calendar size={17} color="#0284c7" />
              <h2 className="card-title">Today&apos;s Appointments</h2>
            </div>
            <button type="button" className="link-btn" onClick={() => onNavigate('appointments')}>
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 14, paddingLeft: 6 }}>
            <div
              style={{
                position: 'absolute',
                left: 10,
                top: 16,
                bottom: 16,
                width: 1.5,
                background: '#e2ebf3',
              }}
            />
            {appointments.slice(0, 4).map((apt, idx) => (
              <div
                key={apt.id}
                onClick={() => onOpenEmr(apt.patientId)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  cursor: 'pointer',
                  position: 'relative',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: '#0ea5e9',
                      flexShrink: 0,
                      zIndex: 1,
                    }}
                  />
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)', width: 58, flexShrink: 0 }}>
                    {apt.time}
                  </span>
                  <div
                    className={`avatar-circle ${idx === 1 ? 'red' : idx === 2 ? 'green' : idx === 3 ? 'teal' : ''}`}
                    style={{
                      width: 34,
                      height: 34,
                      background: idx === 1 ? 'var(--bg-soft-red)' : idx === 2 ? 'var(--bg-pastel-green)' : idx === 3 ? 'var(--bg-soft-teal)' : 'var(--bg-soft-blue)',
                      color: idx === 1 ? 'var(--red-600)' : idx === 2 ? 'var(--green-600)' : idx === 3 ? 'var(--teal-600)' : 'var(--blue-600)',
                    }}
                  >
                    {apt.initials}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)' }}>{apt.patientName}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {apt.condition}
                    </div>
                  </div>
                </div>
                <span
                  className={`badge ${
                    apt.type === 'Follow-up'
                      ? 'badge-green'
                      : apt.type === 'Procedure'
                      ? 'badge-teal'
                      : 'badge-blue'
                  }`}
                >
                  {apt.type}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 2: Today's Surgery Schedule */}
        <div className="card">
          <div className="card-header">
            <div className="card-title-group">
              <Scissors size={17} color="#0d9488" />
              <h2 className="card-title">Today&apos;s Surgery Schedule</h2>
            </div>
            <button type="button" className="link-btn" onClick={() => onNavigate('surgeries')}>
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {surgeries.slice(0, 3).map((surg, idx) => (
              <div
                key={surg.id}
                onClick={() => onNavigate('surgeries')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '13px 4px',
                  borderBottom: idx < 2 ? '1px solid var(--border-subtle)' : 'none',
                  cursor: 'pointer',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{surg.patientName}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                    {surg.operationTheatre} · {surg.procedureName} · {surg.surgeryTime}
                  </div>
                </div>
                <span
                  className={`badge ${
                    surg.status === 'Completed'
                      ? 'badge-green'
                      : surg.status === 'Ongoing'
                      ? 'badge-teal'
                      : 'badge-blue'
                  }`}
                >
                  {surg.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: Orthopaedic Patients Overview (Donut Chart matching Image 1) */}
        <div className="card">
          <div className="card-header">
            <div className="card-title-group">
              <Stethoscope size={17} color="#0284c7" />
              <h2 className="card-title">Orthopaedic Patients Overview</h2>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: 16, paddingTop: 6 }}>
            <svg width="136" height="136" viewBox="0 0 120 120">
              {overviewSlices.map((slice) => {
                const dash = (slice.pct / 100) * circumference;
                const offset = -cumulativePct * (circumference / 100);
                cumulativePct += slice.pct;
                return (
                  <circle
                    key={slice.label}
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="transparent"
                    stroke={slice.color}
                    strokeWidth="16"
                    strokeDasharray={`${dash} ${circumference - dash}`}
                    strokeDashoffset={offset}
                    transform="rotate(-90 60 60)"
                  />
                );
              })}
              <text x="60" y="57" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="700">
                142
              </text>
              <text x="60" y="73" textAnchor="middle" fill="#64748b" fontSize="10.5" fontWeight="500">
                Patients
              </text>
            </svg>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
              {overviewSlices.map((slice) => (
                <div key={slice.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 9, height: 9, borderRadius: '50%', background: slice.color, flexShrink: 0 }} />
                    <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{slice.label}</span>
                  </div>
                  <strong style={{ color: 'var(--text-primary)' }}>{slice.pct}%</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 2-Column Row: Clinical Alerts | Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))', gap: 16 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title-group">
              <AlertTriangle size={17} color="#dc2626" />
              <h2 className="card-title">Clinical Alerts</h2>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {allAlerts.slice(0, 3).map((al) => (
              <div
                key={al.id}
                onClick={() => onOpenEmr(al.patientId)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 12,
                  border: '1px solid',
                  borderColor: al.severity === 'High' ? '#fecaca' : '#dbeafe',
                  background: al.severity === 'High' ? 'var(--bg-soft-red)' : 'var(--bg-soft-blue)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <AlertTriangle size={16} color={al.severity === 'High' ? '#dc2626' : '#2563eb'} style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                      {al.patientName} ({al.uhid})
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                      {al.title}
                    </div>
                  </div>
                </div>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>2h ago</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title-group">
              <Zap size={17} color="#0284c7" />
              <h2 className="card-title">Quick Actions</h2>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
            <button
              type="button"
              onClick={() => onNavigate('appointments')}
              style={{
                padding: '18px 14px',
                borderRadius: 12,
                border: '1px solid #dbeafe',
                background: 'var(--bg-soft-blue)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                color: 'var(--blue-600)',
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              <Calendar size={22} />
              <span>New Appointment</span>
            </button>

            <button
              type="button"
              onClick={() => setAdmissionsOpen(true)}
              style={{
                padding: '18px 14px',
                borderRadius: 12,
                border: '1px solid #ccfbf1',
                background: 'var(--bg-soft-teal)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                color: 'var(--teal-600)',
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              <BedDouble size={22} />
              <span>View Admissions</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('investigations')}
              style={{
                padding: '18px 14px',
                borderRadius: 12,
                border: '1px solid #bbf7d0',
                background: 'var(--bg-pastel-green)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                color: 'var(--green-600)',
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              <FileScan size={22} />
              <span>Investigations &amp; Imaging</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('surgeries')}
              style={{
                padding: '18px 14px',
                borderRadius: 12,
                border: '1px solid var(--border-light)',
                background: '#f8fafc',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                color: 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              <Scissors size={22} />
              <span>Schedule Surgery</span>
            </button>
          </div>
        </div>
      </div>

      {/* Admissions Modal */}
      <Modal
        open={admissionsOpen}
        onClose={() => setAdmissionsOpen(false)}
        large
        title="Orthopaedic Inpatient Admissions"
        subtitle="Active admitted patients across Ortho Wards, Trauma HDU, and Daycare Surgical Suites"
        footer={
          <button type="button" className="btn btn-teal" onClick={() => setAdmissionsOpen(false)}>
            Close
          </button>
        }
      >
        <div className="table-wrap">
          <table className="clinical-table">
            <thead>
              <tr>
                <th>Patient (UHID)</th>
                <th>Ward &amp; Bed</th>
                <th>Diagnosis</th>
                <th>Admission Date</th>
                <th>Assigned Doctor</th>
                <th>Discharge Status</th>
              </tr>
            </thead>
            <tbody>
              {admissions.map((adm) => (
                <tr
                  key={adm.id}
                  className="clickable-row"
                  onClick={() => {
                    setAdmissionsOpen(false);
                    onOpenEmr(adm.patientId);
                  }}
                >
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{adm.patientName}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{adm.uhid}</div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{adm.ward}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--teal-600)' }}>Bed {adm.bedNumber}</div>
                  </td>
                  <td>{adm.diagnosis}</td>
                  <td>{adm.admissionDate}</td>
                  <td>{adm.assignedDoctor}</td>
                  <td>
                    <span
                      className={`badge ${
                        adm.dischargeStatus === 'Ready for Discharge'
                          ? 'badge-green'
                          : adm.dischargeStatus === 'Discharge Planned'
                          ? 'badge-teal'
                          : 'badge-blue'
                      }`}
                    >
                      {adm.dischargeStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal>
    </div>
  );
};
