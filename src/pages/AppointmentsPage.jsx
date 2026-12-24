import { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Plus,
  Search,
  Stethoscope,
  X,
  XCircle,
} from 'lucide-react';
import { Modal } from '../components/Modal';

export const AppointmentsPage = ({
  appointments,
  onUpdateStatus,
  onAddAppointment,
  onOpenEmr,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(appointments[0]?.id || '');
  const [newModalOpen, setNewModalOpen] = useState(false);

  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('45');
  const [newGender, setNewGender] = useState('Male');
  const [newTime, setNewTime] = useState('02:30 PM');
  const [newCondition, setNewCondition] = useState('');
  const [newBodyPart, setNewBodyPart] = useState('Right Knee');
  const [newPriority, setNewPriority] = useState('High');
  const [newDoctor, setNewDoctor] = useState('Dr. Ashraf M.');

  const filtered = useMemo(() => {
    return appointments.filter((apt) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        apt.patientName.toLowerCase().includes(q) ||
        apt.uhid.toLowerCase().includes(q) ||
        apt.condition.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || apt.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [appointments, search, statusFilter]);

  const handleCreateAppointment = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newCondition.trim()) return;
    const initials = newName
      .trim()
      .split(' ')
      .map((s) => s[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const newApt = {
      id: `apt-${Date.now()}`,
      patientId: 'pat-1',
      uhid: `BLH24${Math.floor(1000 + Math.random() * 8999)}`,
      patientName: newName.trim(),
      initials,
      age: Number(newAge) || 40,
      gender: newGender,
      time: newTime,
      date: '2026-12-24',
      type: 'Consultation',
      condition: newCondition.trim(),
      affectedBodyPart: newBodyPart,
      priority: newPriority,
      status: 'Waiting',
      assignedDoctor: newDoctor,
      symptoms: 'Newly scheduled orthopaedic evaluation',
      notes: 'Added via Appointments queue',
    };
    onAddAppointment(newApt);
    setSelectedId(newApt.id);
    setNewName('');
    setNewCondition('');
    setNewModalOpen(false);
  };

  // Order cards so selected card is first (spans 2 columns cleanly at top-left of grid)
  const orderedCards = useMemo(() => {
    if (!selectedId) return filtered;
    const sel = filtered.find((a) => a.id === selectedId);
    if (!sel) return filtered;
    return [sel, ...filtered.filter((a) => a.id !== selectedId)];
  }, [filtered, selectedId]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Top Banner Card (matches Image 2) */}
      <div
        className="card"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          padding: '16px 22px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="kpi-icon blue" style={{ width: 42, height: 42 }}>
            <Calendar size={20} />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: 19, fontWeight: 700, color: 'var(--text-primary)' }}>
              Appointments
            </h1>
            <p style={{ margin: '2px 0 0', fontSize: 12.5, color: 'var(--text-muted)' }}>
              Select a patient from the queue or click any appointment card to open their EMR
            </p>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          style={{ borderRadius: 9999, padding: '10px 18px' }}
          onClick={() => setNewModalOpen(true)}
        >
          <Plus size={16} />
          New Appointment
        </button>
      </div>

      {/* Search & Status Filter Row (matches Image 2) */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div className="search-input-wrap" style={{ width: 320, maxWidth: '100%' }}>
          <Search size={15} />
          <input
            type="text"
            className="input"
            style={{ borderRadius: 9999, background: '#ffffff' }}
            placeholder="Search by patient name, UHID or condition"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="select"
          style={{ width: 170, borderRadius: 9999, background: '#ffffff' }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="All">All Statuses</option>
          <option value="Waiting">Waiting</option>
          <option value="In Consultation">In Consultation</option>
          <option value="Completed">Completed</option>
          <option value="Not Came">Not Came</option>
        </select>
      </div>

      {/* Main Split: Left Patient Queue + Right 3-Column Card Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(255px, 0.82fr) minmax(0, 2.35fr)',
          gap: 18,
          alignItems: 'start',
        }}
      >
        {/* Left: PATIENT LIST */}
        <div className="card" style={{ padding: '16px 14px' }}>
          <div
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              color: 'var(--text-muted)',
              letterSpacing: '0.04em',
              marginBottom: 12,
              paddingLeft: 4,
            }}
          >
            PATIENT LIST ({filtered.length})
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {filtered.map((apt, idx) => {
              const isSelected = apt.id === selectedId;
              return (
                <button
                  key={apt.id}
                  type="button"
                  onClick={() => setSelectedId(apt.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: 12,
                    border: '1px solid',
                    borderColor: isSelected ? '#4ade80' : '#edf2f7',
                    background: isSelected ? '#eafaf1' : '#f8fafc',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 11,
                    transition: 'all 0.16s ease',
                  }}
                >
                  <span
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: '50%',
                      background: isSelected ? '#16a34a' : '#e2e8f0',
                      color: isSelected ? '#ffffff' : '#475569',
                      fontSize: 12,
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                      {apt.patientName}
                    </div>
                    <div
                      style={{
                        fontSize: 11.5,
                        color: 'var(--text-muted)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {apt.condition}
                    </div>
                  </div>
                </button>
              );
            })}

            {filtered.length === 0 && (
              <div style={{ padding: 20, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
                No appointments match your filter.
              </div>
            )}
          </div>
        </div>

        {/* Right: 3-Column Appointment Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
            gap: 16,
          }}
        >
          {orderedCards.map((apt) => {
            const isExpanded = apt.id === selectedId;

            if (isExpanded) {
              return (
                <div
                  key={apt.id}
                  className="card"
                  onClick={() => onOpenEmr(apt.patientId)}
                  style={{
                    gridColumn: 'span 2',
                    cursor: 'pointer',
                    borderColor: '#38bdf8',
                    boxShadow: '0 6px 20px rgba(14, 165, 233, 0.08)',
                    display: 'grid',
                    gridTemplateColumns: '150px minmax(0, 1fr)',
                    gap: 20,
                    alignItems: 'center',
                    padding: '20px 22px',
                  }}
                >
                  {/* Left: Large Avatar Box + Name + Status Pill */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                    <div
                      style={{
                        width: 126,
                        height: 118,
                        borderRadius: 16,
                        background: '#eff6ff',
                        color: '#2563eb',
                        fontSize: 38,
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {apt.initials[0]}
                    </div>
                    <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                      {apt.patientName}
                    </div>
                    <span className="badge badge-green">
                      <CheckCircle2 size={12} />
                      {apt.type}
                    </span>
                  </div>

                  {/* Right: Numbered Appointment Details + Complete / Not Came / Consult Buttons */}
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 12,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                          {apt.patientName}
                        </span>
                        <span className="badge badge-green">
                          <CheckCircle2 size={12} />
                          {apt.type}
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label="Collapse card"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedId('');
                        }}
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          border: '1px solid var(--border-light)',
                          background: '#f8fafc',
                          color: 'var(--text-muted)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <X size={14} />
                      </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--text-muted)' }}>1. Name / UHID</span>
                        <strong style={{ color: 'var(--text-primary)' }}>{apt.patientName} ({apt.uhid})</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--text-muted)' }}>2. Appointment date</span>
                        <strong style={{ color: 'var(--text-primary)' }}>{apt.date} · {apt.time}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--text-muted)' }}>3. Age / Gender</span>
                        <strong style={{ color: 'var(--text-primary)' }}>{apt.age} Y · {apt.gender}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--text-muted)' }}>4. Condition</span>
                        <strong style={{ color: 'var(--text-primary)', textAlign: 'right' }}>{apt.condition}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--text-muted)' }}>5. Status</span>
                        <strong style={{ color: 'var(--text-primary)' }}>{apt.status}</strong>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: 10,
                        marginTop: 16,
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        className="btn btn-sm"
                        style={{
                          borderRadius: 9999,
                          background: '#16a34a',
                          color: '#ffffff',
                          padding: '8px 16px',
                        }}
                        onClick={() => onUpdateStatus(apt.id, 'Completed')}
                      >
                        <CheckCircle2 size={14} />
                        Complete
                      </button>

                      <button
                        type="button"
                        className="btn btn-soft-red btn-sm"
                        style={{ borderRadius: 9999, padding: '8px 16px' }}
                        onClick={() => onUpdateStatus(apt.id, 'Not Came')}
                      >
                        <XCircle size={14} />
                        Not Came
                      </button>

                      <button
                        type="button"
                        className="btn btn-sm"
                        style={{
                          borderRadius: 9999,
                          background: '#0284c7',
                          color: '#ffffff',
                          padding: '8px 18px',
                        }}
                        onClick={() => onOpenEmr(apt.patientId)}
                      >
                        <Stethoscope size={14} />
                        Consult
                      </button>
                    </div>
                  </div>
                </div>
              );
            }

            // Compact Vertical Appointment Card (matches Image 2)
            return (
              <div
                key={apt.id}
                className="card"
                onClick={() => onOpenEmr(apt.patientId)}
                style={{
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '18px 14px',
                }}
              >
                <span className={`badge ${apt.priority === 'High' ? 'badge-red' : 'badge-green'}`}>
                  {apt.priority}
                </span>

                <div
                  className="avatar-circle"
                  style={{
                    width: 36,
                    height: 36,
                    background: apt.priority === 'High' ? 'var(--bg-pastel-green)' : 'var(--bg-soft-blue)',
                    color: apt.priority === 'High' ? 'var(--green-600)' : 'var(--blue-600)',
                  }}
                >
                  {apt.initials[0]}
                </div>

                <div>
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                    {apt.patientName}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>
                    {apt.condition}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                    {apt.age} Y • {apt.gender}
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)', marginTop: 2 }}>
                    {apt.uhid}
                  </div>
                </div>

                <div
                  style={{
                    width: '100%',
                    paddingTop: 10,
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <span className="badge badge-blue">
                    <Clock size={12} />
                    {apt.time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* New Appointment Modal */}
      <Modal
        open={newModalOpen}
        onClose={() => setNewModalOpen(false)}
        title="Schedule New Orthopaedic Appointment"
        subtitle="Add patient to today's OPD consultation queue"
      >
        <form onSubmit={handleCreateAppointment} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-grid-2">
            <div className="form-field">
              <label className="form-label">Patient Full Name</label>
              <input
                className="input"
                required
                placeholder="e.g., Karthik V"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label className="form-label">Orthopaedic Condition</label>
              <input
                className="input"
                required
                placeholder="e.g., Meniscus Tear Evaluation"
                value={newCondition}
                onChange={(e) => setNewCondition(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label className="form-label">Age</label>
              <input type="number" className="input" value={newAge} onChange={(e) => setNewAge(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Gender</label>
              <select className="select" value={newGender} onChange={(e) => setNewGender(e.target.value)}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div className="form-field">
              <label className="form-label">Appointment Time</label>
              <input className="input" value={newTime} onChange={(e) => setNewTime(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Affected Body Part</label>
              <input className="input" value={newBodyPart} onChange={(e) => setNewBodyPart(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Priority</label>
              <select className="select" value={newPriority} onChange={(e) => setNewPriority(e.target.value)}>
                <option value="High">High</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div className="form-field">
              <label className="form-label">Assigned Surgeon</label>
              <select className="select" value={newDoctor} onChange={(e) => setNewDoctor(e.target.value)}>
                <option value="Dr. Ashraf M.">Dr. Ashraf M.</option>
                <option value="Dr. Vikram Rao">Dr. Vikram Rao</option>
                <option value="Dr. Priya N.">Dr. Priya N.</option>
                <option value="Dr. Karthik S.">Dr. Karthik S.</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setNewModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Appointment</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
