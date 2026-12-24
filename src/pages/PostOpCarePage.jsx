import { useState } from 'react';
import { Activity, AlertTriangle, CalendarCheck, CheckCircle2, HeartPulse } from 'lucide-react';
import { Modal } from '../components/Modal';

export const PostOpCarePage = ({ records, onUpdateRecord }) => {
  const [selected, setSelected] = useState(null);

  const stableCount = records.filter(
    (r) => r.recoveryStatus === 'Stable' || r.recoveryStatus === 'Discharge Ready'
  ).length;
  const monitoringCount = records.filter(
    (r) => r.recoveryStatus === 'Monitoring' || r.recoveryStatus === 'Under Review'
  ).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon blue"><HeartPulse size={20} /></div>
          <div>
            <div className="kpi-label">Post-op Patients</div>
            <div className="kpi-value-row"><span className="kpi-value">{records.length}</span></div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon green"><CheckCircle2 size={20} /></div>
          <div>
            <div className="kpi-label">Stable / Discharge Ready</div>
            <div className="kpi-value-row"><span className="kpi-value">{stableCount}</span></div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon red"><AlertTriangle size={20} /></div>
          <div>
            <div className="kpi-label">Under Monitoring</div>
            <div className="kpi-value-row"><span className="kpi-value">{monitoringCount}</span></div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon teal"><Activity size={20} /></div>
          <div>
            <div className="kpi-label">Active Physiotherapy</div>
            <div className="kpi-value-row"><span className="kpi-value">{records.length}</span></div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title-group">
            <Activity size={17} color="#0d9488" />
            <h2 className="card-title">Post-operative Care &amp; Rehabilitation Tracking</h2>
          </div>
          <span className="badge badge-teal">Click any patient for complete recovery details</span>
        </div>

        <div className="table-wrap">
          <table className="clinical-table">
            <thead>
              <tr>
                <th>Patient (UHID)</th>
                <th>Surgery Details</th>
                <th>Post-op Day</th>
                <th>Pain Score</th>
                <th>Weight-Bearing Status</th>
                <th>Rehab Progress</th>
                <th>Recovery Status</th>
                <th>Follow-up</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec) => (
                <tr key={rec.id} className="clickable-row" onClick={() => setSelected(rec)}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar-circle teal">{rec.initials}</div>
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{rec.patientName}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{rec.uhid}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{rec.surgeryName}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Done: {rec.surgeryDate}</div>
                  </td>
                  <td><span className="badge badge-blue">Day {rec.postOpDay}</span></td>
                  <td style={{ fontWeight: 700 }}>{rec.painScore} / 10</td>
                  <td style={{ fontSize: 12.5 }}>{rec.weightBearingStatus}</td>
                  <td style={{ minWidth: 140 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ flex: 1, height: 7, borderRadius: 9999, background: '#edf2f7', overflow: 'hidden' }}>
                        <div style={{ width: `${rec.rehabProgress}%`, height: '100%', background: '#16a34a' }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 700 }}>{rec.rehabProgress}%</span>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        rec.recoveryStatus === 'Stable' || rec.recoveryStatus === 'Discharge Ready'
                          ? 'badge-green'
                          : 'badge-red'
                      }`}
                    >
                      {rec.recoveryStatus}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{rec.followUpDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        large
        title={selected ? `Post-operative Recovery — ${selected.patientName}` : ''}
        subtitle={
          selected ? `${selected.uhid} · ${selected.surgeryName} · Post-op Day ${selected.postOpDay}` : ''
        }
        footer={
          selected && (
            <button type="button" className="btn btn-teal" onClick={() => setSelected(null)}>
              Save &amp; Close
            </button>
          )
        }
      >
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-grid-2">
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-muted)' }}>Wound Assessment</div>
                <div style={{ fontSize: 13, fontWeight: 600, marginTop: 3 }}>{selected.woundAssessment}</div>
              </div>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-muted)' }}>Dressing Schedule</div>
                <div style={{ fontSize: 13, fontWeight: 600, marginTop: 3 }}>{selected.dressingSchedule}</div>
              </div>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-soft-blue)' }}>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--blue-600)' }}>Mobility Assessment</div>
                <div style={{ fontSize: 13, fontWeight: 600, marginTop: 3 }}>{selected.mobilityAssessment}</div>
              </div>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-soft-teal)' }}>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--teal-600)' }}>Physiotherapy Sessions</div>
                <div style={{ fontSize: 13, fontWeight: 600, marginTop: 3 }}>{selected.physiotherapySessions}</div>
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-field">
                <label className="form-label">Update Recovery Status</label>
                <select
                  className="select"
                  value={selected.recoveryStatus}
                  onChange={(e) => {
                    const updated = { ...selected, recoveryStatus: e.target.value };
                    setSelected(updated);
                    onUpdateRecord(updated);
                  }}
                >
                  <option value="Stable">Stable</option>
                  <option value="Monitoring">Monitoring</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Discharge Ready">Discharge Ready</option>
                </select>
              </div>
              <div className="form-field">
                <label className="form-label">Weight-Bearing Status</label>
                <select
                  className="select"
                  value={selected.weightBearingStatus}
                  onChange={(e) => {
                    const updated = { ...selected, weightBearingStatus: e.target.value };
                    setSelected(updated);
                    onUpdateRecord(updated);
                  }}
                >
                  <option value="Non-Weight Bearing">Non-Weight Bearing</option>
                  <option value="Partial Weight Bearing">Partial Weight Bearing</option>
                  <option value="Weight Bearing as Tolerated">Weight Bearing as Tolerated</option>
                  <option value="Full Weight Bearing">Full Weight Bearing</option>
                </select>
              </div>
            </div>

            <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-pastel-green)', border: '1px solid #bbf7d0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12.5, fontWeight: 700, color: 'var(--green-600)' }}>
                <CalendarCheck size={15} />
                Discharge Planning &amp; Follow-up ({selected.followUpDate})
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-primary)', marginTop: 4 }}>
                {selected.dischargePlanning}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
