import { useMemo, useState } from 'react';
import {
  Activity,
  Bone,
  Plus,
  RotateCcw,
  Scissors,
  Search,
  Stethoscope,
  Users,
} from 'lucide-react';
import { Modal } from '../components/Modal';

export const PatientManagementPage = ({ patients, onAddPatient, onOpenEmr }) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [doctorFilter, setDoctorFilter] = useState('All');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [age, setAge] = useState('44');
  const [gender, setGender] = useState('Male');
  const [diagnosis, setDiagnosis] = useState('');
  const [fractureDetails, setFractureDetails] = useState('');
  const [bodyPart, setBodyPart] = useState('Left Knee');
  const [doctor, setDoctor] = useState('Dr. Ashraf M.');
  const [status, setStatus] = useState('Under Treatment');

  const filtered = useMemo(() => {
    return patients.filter((p) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.uhid.toLowerCase().includes(q) ||
        p.diagnosis.toLowerCase().includes(q) ||
        p.affectedBodyPart.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || p.treatmentStatus === statusFilter;
      const matchesDoc = doctorFilter === 'All' || p.assignedDoctor === doctorFilter;
      return matchesSearch && matchesStatus && matchesDoc;
    });
  }, [patients, search, statusFilter, doctorFilter]);

  const underTreatmentCount = patients.filter((p) => p.treatmentStatus === 'Under Treatment').length;
  const surgeryCount = patients.filter(
    (p) => p.treatmentStatus === 'Scheduled Surgery' || p.treatmentStatus === 'Post-op'
  ).length;
  const rehabCount = patients.filter((p) => p.treatmentStatus === 'Rehabilitation').length;

  const handleCreatePatient = (e) => {
    e.preventDefault();
    if (!name.trim() || !diagnosis.trim()) return;
    const initials = name
      .trim()
      .split(' ')
      .map((s) => s[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
    const uhid = `BLH24${Math.floor(1000 + Math.random() * 8999)}`;

    const newPatient = {
      id: `pat-${Date.now()}`,
      uhid,
      name: name.trim(),
      initials,
      age: Number(age) || 40,
      gender,
      phone: '+91 98400 11223',
      bloodGroup: 'O+',
      diagnosis: diagnosis.trim(),
      fractureDetails: fractureDetails.trim() || 'Clinical evaluation in progress',
      affectedBodyPart: bodyPart,
      assignedDoctor: doctor,
      treatmentStatus: status,
      medicalHistory: ['Newly registered orthopaedic patient'],
      nextFollowUp: 'Dec 30, 2026',
      totalVisits: 1,
      doctorConsultations: 1,
      investigationsCompleted: 0,
      reportsReviewed: 0,
      vitals: {
        bp: '120/80 mmHg',
        pulse: 74,
        temperature: '98.4 °F',
        weight: '70 kg',
        bmi: '24.2 kg/m²',
        spo2: '98%',
        updatedAt: 'Registered Today',
      },
      labs: [],
      prescriptions: [],
      alerts: [],
      notes: [],
      consultation: {
        date: 'Dec 24, 2026',
        doctor,
        chiefComplaint: diagnosis.trim(),
        painScore: 4,
        affectedBodyPart: bodyPart,
        rangeOfMotion: 'Assessment pending',
        fractureDetails: fractureDetails.trim() || 'Pending imaging',
        diagnosis: diagnosis.trim(),
        treatmentPlan: 'Initial orthopaedic workup and imaging ordered.',
      },
      timeline: [{ time: 'Today', title: 'Patient Registered', detail: `Assigned to ${doctor}` }],
    };

    onAddPatient(newPatient);
    setName('');
    setDiagnosis('');
    setFractureDetails('');
    setAddModalOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon teal"><Users size={20} /></div>
          <div>
            <div className="kpi-label">Total Orthopaedic Patients</div>
            <div className="kpi-value-row">
              <span className="kpi-value">{patients.length}</span>
              <span className="kpi-trend">Active Registry</span>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon blue"><Stethoscope size={20} /></div>
          <div>
            <div className="kpi-label">Patients Under Treatment</div>
            <div className="kpi-value-row"><span className="kpi-value">{underTreatmentCount}</span></div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon grey"><Scissors size={20} /></div>
          <div>
            <div className="kpi-label">Surgery Patients</div>
            <div className="kpi-value-row"><span className="kpi-value">{surgeryCount}</span></div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon green"><Activity size={20} /></div>
          <div>
            <div className="kpi-label">Rehabilitation Patients</div>
            <div className="kpi-value-row"><span className="kpi-value">{rehabCount}</span></div>
          </div>
        </div>
      </div>

      <div className="card">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div className="search-input-wrap" style={{ flex: '1 1 260px', maxWidth: 360 }}>
            <Search size={15} />
            <input
              className="input"
              placeholder="Search by patient name, UHID, diagnosis, body part..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
            <select className="select" style={{ width: 175 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="All">Status: All</option>
              <option value="Under Treatment">Under Treatment</option>
              <option value="Post-op">Post-op</option>
              <option value="Scheduled Surgery">Scheduled Surgery</option>
              <option value="Rehabilitation">Rehabilitation</option>
              <option value="Recovered">Recovered</option>
            </select>

            <select className="select" style={{ width: 170 }} value={doctorFilter} onChange={(e) => setDoctorFilter(e.target.value)}>
              <option value="All">Surgeon: All</option>
              <option value="Dr. Ashraf M.">Dr. Ashraf M.</option>
              <option value="Dr. Vikram Rao">Dr. Vikram Rao</option>
              <option value="Dr. Priya N.">Dr. Priya N.</option>
              <option value="Dr. Karthik S.">Dr. Karthik S.</option>
            </select>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setSearch('');
                setStatusFilter('All');
                setDoctorFilter('All');
              }}
            >
              <RotateCcw size={14} />
              Reset
            </button>

            <button type="button" className="btn btn-primary" onClick={() => setAddModalOpen(true)}>
              <Plus size={15} />
              Add Patient
            </button>
          </div>
        </div>

        <div className="table-wrap">
          <table className="clinical-table">
            <thead>
              <tr>
                <th>Patient Name (UHID)</th>
                <th>Age / Gender</th>
                <th>Orthopaedic Diagnosis</th>
                <th>Fracture / Injury Details</th>
                <th>Affected Part</th>
                <th>Assigned Doctor</th>
                <th>Treatment Status</th>
                <th>Medical History</th>
                <th>Next Follow-up</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="clickable-row" onClick={() => setSelectedPatient(p)} title="Click to view complete medical records">
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar-circle">{p.initials}</div>
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{p.name}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{p.uhid}</div>
                      </div>
                    </div>
                  </td>
                  <td>{p.age} Y / {p.gender}</td>
                  <td style={{ fontWeight: 600, color: 'var(--text-primary)', maxWidth: 200 }}>{p.diagnosis}</td>
                  <td style={{ maxWidth: 200, fontSize: 12 }}>{p.fractureDetails}</td>
                  <td><span className="badge badge-teal">{p.affectedBodyPart}</span></td>
                  <td>{p.assignedDoctor}</td>
                  <td>
                    <span
                      className={`badge ${
                        p.treatmentStatus === 'Post-op' || p.treatmentStatus === 'Recovered'
                          ? 'badge-green'
                          : p.treatmentStatus === 'Scheduled Surgery'
                          ? 'badge-red'
                          : 'badge-blue'
                      }`}
                    >
                      {p.treatmentStatus}
                    </span>
                  </td>
                  <td style={{ maxWidth: 180, fontSize: 12 }}>{p.medicalHistory[0]}</td>
                  <td style={{ fontWeight: 600 }}>{p.nextFollowUp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={Boolean(selectedPatient)}
        onClose={() => setSelectedPatient(null)}
        large
        title={selectedPatient ? `Complete Medical Records — ${selectedPatient.name}` : ''}
        subtitle={
          selectedPatient
            ? `UHID: ${selectedPatient.uhid} · ${selectedPatient.age} Y / ${selectedPatient.gender} · Blood Group ${selectedPatient.bloodGroup}`
            : ''
        }
        footer={
          selectedPatient && (
            <>
              <button type="button" className="btn btn-secondary" onClick={() => setSelectedPatient(null)}>Close</button>
              <button
                type="button"
                className="btn btn-teal"
                onClick={() => {
                  const id = selectedPatient.id;
                  setSelectedPatient(null);
                  onOpenEmr(id);
                }}
              >
                <Bone size={15} />
                Open Patient EMR
              </button>
            </>
          )
        }
      >
        {selectedPatient && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-grid-2">
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-soft-blue)' }}>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--blue-600)' }}>Orthopaedic Diagnosis</div>
                <div style={{ fontSize: 14, fontWeight: 700, marginTop: 3 }}>{selectedPatient.diagnosis}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>{selectedPatient.fractureDetails}</div>
              </div>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-soft-teal)' }}>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--teal-600)' }}>Care &amp; Follow-up</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 3 }}>
                  {selectedPatient.assignedDoctor} · {selectedPatient.affectedBodyPart}
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>
                  Status: {selectedPatient.treatmentStatus} · Next Follow-up: {selectedPatient.nextFollowUp}
                </div>
              </div>
            </div>

            <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-subtle)', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>Medical History</div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: 'var(--text-secondary)' }}>
                {selectedPatient.medicalHistory.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>

            <div style={{ padding: 12, borderRadius: 12, background: '#ffffff', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>Latest Vitals &amp; Treatment Plan</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                BP: <strong>{selectedPatient.vitals.bp}</strong> · Pulse: <strong>{selectedPatient.vitals.pulse} bpm</strong> · SpO2: <strong>{selectedPatient.vitals.spo2}</strong>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-primary)', marginTop: 6 }}>{selectedPatient.consultation.treatmentPlan}</div>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={addModalOpen} onClose={() => setAddModalOpen(false)} title="Register New Orthopaedic Patient">
        <form onSubmit={handleCreatePatient} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-grid-2">
            <div className="form-field">
              <label className="form-label">Patient Full Name</label>
              <input className="input" required value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Age</label>
              <input type="number" className="input" value={age} onChange={(e) => setAge(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Gender</label>
              <select className="select" value={gender} onChange={(e) => setGender(e.target.value)}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div className="form-field">
              <label className="form-label">Affected Body Part</label>
              <input className="input" value={bodyPart} onChange={(e) => setBodyPart(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Assigned Surgeon</label>
              <select className="select" value={doctor} onChange={(e) => setDoctor(e.target.value)}>
                <option value="Dr. Ashraf M.">Dr. Ashraf M.</option>
                <option value="Dr. Vikram Rao">Dr. Vikram Rao</option>
                <option value="Dr. Priya N.">Dr. Priya N.</option>
                <option value="Dr. Karthik S.">Dr. Karthik S.</option>
              </select>
            </div>
            <div className="form-field">
              <label className="form-label">Treatment Status</label>
              <select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="Under Treatment">Under Treatment</option>
                <option value="Scheduled Surgery">Scheduled Surgery</option>
                <option value="Post-op">Post-op</option>
                <option value="Rehabilitation">Rehabilitation</option>
              </select>
            </div>
          </div>
          <div className="form-field">
            <label className="form-label">Orthopaedic Diagnosis</label>
            <input className="input" required value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} />
          </div>
          <div className="form-field">
            <label className="form-label">Fracture / Injury Details</label>
            <input className="input" value={fractureDetails} onChange={(e) => setFractureDetails(e.target.value)} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setAddModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Register Patient</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
