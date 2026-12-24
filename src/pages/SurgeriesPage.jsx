import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Plus, Scissors, ShieldCheck } from 'lucide-react';
import { Modal } from '../components/Modal';

export const SurgeriesPage = ({ surgeries, onAddSurgery, onUpdateSurgery }) => {
  const [selectedSurgery, setSelectedSurgery] = useState(null);
  const [scheduleOpen, setScheduleOpen] = useState(false);

  const [patientName, setPatientName] = useState('');
  const [procedureName, setProcedureName] = useState('');
  const [surgeon, setSurgeon] = useState('Dr. Ashraf M.');
  const [ot, setOt] = useState('OT - 01');
  const [date, setDate] = useState('Dec 25, 2026');
  const [time, setTime] = useState('10:00 AM');
  const [anaesthesia, setAnaesthesia] = useState('Cleared');
  const [implant, setImplant] = useState('Verified & Sterile');

  const todaysCount = surgeries.filter((s) => s.surgeryDate === 'Dec 24, 2026').length;
  const scheduledList = surgeries.filter((s) => s.status === 'Scheduled');
  const ongoingList = surgeries.filter((s) => s.status === 'Ongoing');
  const completedList = surgeries.filter((s) => s.status === 'Completed');

  const handleSchedule = (e) => {
    e.preventDefault();
    if (!patientName.trim() || !procedureName.trim()) return;
    const initials = patientName
      .trim()
      .split(' ')
      .map((s) => s[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const newSurg = {
      id: `surg-${Date.now()}`,
      patientId: 'pat-1',
      uhid: `BLH24${Math.floor(1000 + Math.random() * 8999)}`,
      patientName: patientName.trim(),
      initials,
      age: 46,
      gender: 'Male',
      procedureName: procedureName.trim(),
      assignedSurgeon: surgeon,
      operationTheatre: ot,
      surgeryDate: date,
      surgeryTime: time,
      estimatedDuration: '1 hr 45 min',
      status: 'Scheduled',
      anaesthesiaClearance: anaesthesia,
      implantAvailability: implant,
      preOpChecklist: [
        { id: `chk-${Date.now()}-1`, label: 'Informed surgical consent signed', completed: true },
        { id: `chk-${Date.now()}-2`, label: 'Surgical site marked', completed: false },
        { id: `chk-${Date.now()}-3`, label: 'Implant & OT instruments verified', completed: implant === 'Verified & Sterile' },
      ],
      notes: 'Scheduled via BloomLife Surgeries module.',
    };
    onAddSurgery(newSurg);
    setPatientName('');
    setProcedureName('');
    setScheduleOpen(false);
  };

  const toggleChecklistItem = (surg, itemId) => {
    const updated = {
      ...surg,
      preOpChecklist: surg.preOpChecklist.map((c) =>
        c.id === itemId ? { ...c, completed: !c.completed } : c
      ),
    };
    onUpdateSurgery(updated);
    setSelectedSurgery(updated);
  };

  const updateStatus = (surg, status) => {
    const updated = { ...surg, status };
    onUpdateSurgery(updated);
    setSelectedSurgery(updated);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div
        className="card"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="kpi-icon teal"><Scissors size={20} /></div>
          <div>
            <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>Orthopaedic Surgeries</h1>
            <p style={{ margin: '2px 0 0', fontSize: 12.5, color: 'var(--text-muted)' }}>
              Operation theatre schedule, pre-operative checklists, anaesthesia &amp; implant readiness
            </p>
          </div>
        </div>

        <button type="button" className="btn btn-primary" onClick={() => setScheduleOpen(true)}>
          <Plus size={16} />
          Schedule Surgery
        </button>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon blue"><Calendar size={20} /></div>
          <div>
            <div className="kpi-label">Today&apos;s Surgeries</div>
            <div className="kpi-value-row"><span className="kpi-value">{todaysCount}</span></div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon teal"><Clock size={20} /></div>
          <div>
            <div className="kpi-label">Scheduled Surgeries</div>
            <div className="kpi-value-row"><span className="kpi-value">{scheduledList.length}</span></div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon grey"><Scissors size={20} /></div>
          <div>
            <div className="kpi-label">Ongoing Surgeries</div>
            <div className="kpi-value-row"><span className="kpi-value">{ongoingList.length}</span></div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon green"><CheckCircle2 size={20} /></div>
          <div>
            <div className="kpi-label">Completed Surgeries</div>
            <div className="kpi-value-row"><span className="kpi-value">{completedList.length}</span></div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title-group">
            <Scissors size={17} color="#0d9488" />
            <h2 className="card-title">Upcoming &amp; Active Surgery Schedule ({scheduledList.length + ongoingList.length})</h2>
          </div>
          <span className="badge badge-teal">Click row for Pre-op Checklist &amp; Details</span>
        </div>

        <div className="table-wrap">
          <table className="clinical-table">
            <thead>
              <tr>
                <th>Date &amp; Time</th>
                <th>Patient Details</th>
                <th>Procedure Name</th>
                <th>Assigned Surgeon</th>
                <th>OT</th>
                <th>Pre-op Checklist</th>
                <th>Anaesthesia</th>
                <th>Implant Availability</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[...ongoingList, ...scheduledList].map((s) => {
                const doneCount = s.preOpChecklist.filter((c) => c.completed).length;
                return (
                  <tr key={s.id} className="clickable-row" onClick={() => setSelectedSurgery(s)}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{s.surgeryTime}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{s.surgeryDate}</div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                        <div className="avatar-circle">{s.initials}</div>
                        <div>
                          <div style={{ fontWeight: 700 }}>{s.patientName}</div>
                          <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{s.uhid} · {s.age}Y</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{s.procedureName}</td>
                    <td>{s.assignedSurgeon}</td>
                    <td><span className="badge badge-blue">{s.operationTheatre}</span></td>
                    <td><span className="badge badge-teal">{doneCount} / {s.preOpChecklist.length} Verified</span></td>
                    <td>
                      <span className={`badge ${s.anaesthesiaClearance.includes('Cleared') ? 'badge-green' : 'badge-red'}`}>
                        {s.anaesthesiaClearance}
                      </span>
                    </td>
                    <td style={{ fontSize: 12 }}>{s.implantAvailability}</td>
                    <td>
                      <span className={`badge ${s.status === 'Ongoing' ? 'badge-teal' : 'badge-blue'}`}>{s.status}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title-group">
            <CheckCircle2 size={17} color="#16a34a" />
            <h2 className="card-title">Completed Surgeries ({completedList.length})</h2>
          </div>
        </div>

        <div className="table-wrap">
          <table className="clinical-table">
            <thead>
              <tr>
                <th>Date &amp; Time</th>
                <th>Patient (UHID)</th>
                <th>Procedure Name</th>
                <th>Assigned Surgeon</th>
                <th>OT</th>
                <th>Duration</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {completedList.map((s) => (
                <tr key={s.id} className="clickable-row" onClick={() => setSelectedSurgery(s)}>
                  <td>{s.surgeryDate} · {s.surgeryTime}</td>
                  <td style={{ fontWeight: 600 }}>{s.patientName} ({s.uhid})</td>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{s.procedureName}</td>
                  <td>{s.assignedSurgeon}</td>
                  <td><span className="badge badge-blue">{s.operationTheatre}</span></td>
                  <td>{s.estimatedDuration}</td>
                  <td><span className="badge badge-green">Completed</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={Boolean(selectedSurgery)}
        onClose={() => setSelectedSurgery(null)}
        large
        title={selectedSurgery ? selectedSurgery.procedureName : ''}
        subtitle={
          selectedSurgery
            ? `${selectedSurgery.patientName} (${selectedSurgery.uhid}) · ${selectedSurgery.operationTheatre} · ${selectedSurgery.surgeryDate} at ${selectedSurgery.surgeryTime}`
            : ''
        }
        footer={
          selectedSurgery && (
            <button type="button" className="btn btn-teal" onClick={() => setSelectedSurgery(null)}>Done</button>
          )
        }
      >
        {selectedSurgery && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
              <div style={{ padding: 10, borderRadius: 10, background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Assigned Surgeon</div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{selectedSurgery.assignedSurgeon}</div>
              </div>
              <div style={{ padding: 10, borderRadius: 10, background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Anaesthesia Clearance</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--green-600)' }}>
                  {selectedSurgery.anaesthesiaClearance}
                </div>
              </div>
              <div style={{ padding: 10, borderRadius: 10, background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Implant Availability</div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{selectedSurgery.implantAvailability}</div>
              </div>
            </div>

            <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <ShieldCheck size={16} color="#0d9488" />
                <strong style={{ fontSize: 13.5 }}>Interactive Pre-operative Checklist</strong>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {selectedSurgery.preOpChecklist.map((chk) => (
                  <label
                    key={chk.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      fontSize: 13,
                      cursor: 'pointer',
                      padding: '6px 8px',
                      borderRadius: 8,
                      background: chk.completed ? 'var(--bg-pastel-green)' : 'var(--bg-subtle)',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={chk.completed}
                      onChange={() => toggleChecklistItem(selectedSurgery, chk.id)}
                    />
                    <span style={{ fontWeight: 500 }}>{chk.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                <strong>OT Notes:</strong> {selectedSurgery.notes}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {['Scheduled', 'Ongoing', 'Completed'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`btn btn-sm ${selectedSurgery.status === st ? 'btn-teal' : 'btn-secondary'}`}
                    onClick={() => updateStatus(selectedSurgery, st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={scheduleOpen} onClose={() => setScheduleOpen(false)} title="Schedule Orthopaedic Surgery">
        <form onSubmit={handleSchedule} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-grid-2">
            <div className="form-field">
              <label className="form-label">Patient Name</label>
              <input className="input" required value={patientName} onChange={(e) => setPatientName(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Procedure Name</label>
              <input className="input" required value={procedureName} onChange={(e) => setProcedureName(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Assigned Surgeon</label>
              <select className="select" value={surgeon} onChange={(e) => setSurgeon(e.target.value)}>
                <option value="Dr. Ashraf M.">Dr. Ashraf M.</option>
                <option value="Dr. Vikram Rao">Dr. Vikram Rao</option>
                <option value="Dr. Priya N.">Dr. Priya N.</option>
                <option value="Dr. Karthik S.">Dr. Karthik S.</option>
              </select>
            </div>
            <div className="form-field">
              <label className="form-label">Operation Theatre</label>
              <select className="select" value={ot} onChange={(e) => setOt(e.target.value)}>
                <option value="OT - 01">OT - 01</option>
                <option value="OT - 02">OT - 02</option>
                <option value="OT - 03">OT - 03</option>
              </select>
            </div>
            <div className="form-field">
              <label className="form-label">Surgery Date</label>
              <input className="input" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Surgery Time</label>
              <input className="input" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Anaesthesia Clearance</label>
              <select className="select" value={anaesthesia} onChange={(e) => setAnaesthesia(e.target.value)}>
                <option value="Cleared">Cleared</option>
                <option value="ASA II Cleared">ASA II Cleared</option>
                <option value="Pending Review">Pending Review</option>
              </select>
            </div>
            <div className="form-field">
              <label className="form-label">Implant Availability</label>
              <select className="select" value={implant} onChange={(e) => setImplant(e.target.value)}>
                <option value="Verified & Sterile">Verified &amp; Sterile</option>
                <option value="Reserved in OT">Reserved in OT</option>
                <option value="Not Required">Not Required</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setScheduleOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Confirm Surgery</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
