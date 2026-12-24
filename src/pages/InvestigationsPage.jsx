import { useMemo, useState } from 'react';
import {
  Download,
  Eye,
  FileScan,
  FileText,
  FlaskConical,
  Plus,
  ScanLine,
  Search,
} from 'lucide-react';
import { MedicalImageViewer } from '../components/MedicalImageViewer';
import { Modal } from '../components/Modal';
import { downloadInvestigationReport } from '../utils/downloadReport';

export const InvestigationsPage = ({ investigations, onAddInvestigation }) => {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [previewInv, setPreviewInv] = useState(null);
  const [reportModalInv, setReportModalInv] = useState(null);
  const [newInvOpen, setNewInvOpen] = useState(false);

  const [patientName, setPatientName] = useState('Arun Kumar');
  const [category, setCategory] = useState('X-ray');
  const [invType, setInvType] = useState('AP & Lateral Radiograph');
  const [bodyPart, setBodyPart] = useState('Left Knee');

  const counts = useMemo(() => {
    return {
      All: investigations.length,
      'X-ray': investigations.filter((i) => i.category === 'X-ray').length,
      MRI: investigations.filter((i) => i.category === 'MRI').length,
      'CT Scan': investigations.filter((i) => i.category === 'CT Scan').length,
      Laboratory: investigations.filter((i) => i.category === 'Laboratory').length,
    };
  }, [investigations]);

  const filtered = useMemo(() => {
    return investigations.filter((inv) => {
      const matchesTab = activeTab === 'All' || inv.category === activeTab;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        inv.patientName.toLowerCase().includes(q) ||
        inv.uhid.toLowerCase().includes(q) ||
        inv.affectedBodyPart.toLowerCase().includes(q) ||
        inv.investigationType.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [investigations, activeTab, search]);

  const handleCreateInv = (e) => {
    e.preventDefault();
    const initials = patientName
      .trim()
      .split(' ')
      .map((s) => s[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const newItem = {
      id: `inv-${Date.now()}`,
      patientId: 'pat-1',
      uhid: `BLH24${Math.floor(1000 + Math.random() * 8999)}`,
      patientName: patientName.trim() || 'Arun Kumar',
      initials,
      age: 42,
      gender: 'Male',
      category,
      investigationType: invType.trim(),
      affectedBodyPart: bodyPart.trim(),
      requestedDate: 'Dec 24, 2026',
      requestedTime: '04:10 PM',
      status: 'In Progress',
      reportSummary: `${category} of ${bodyPart} requested; awaiting final radiologist sign-off.`,
      radiologist: 'Dr. Meera Iyer (MSK Radiology)',
      slides: [
        {
          id: `s-${Date.now()}-1`,
          modality: category,
          label: `${category} Primary View — ${bodyPart}`,
          viewType: 'Standard View',
          bodyPart,
          findings: `Preliminary acquisition complete for ${bodyPart}; alignment under review.`,
        },
        {
          id: `s-${Date.now()}-2`,
          modality: category,
          label: `${category} Secondary View — ${bodyPart}`,
          viewType: 'Orthogonal View',
          bodyPart,
          findings: 'Secondary plane reconstruction stored in PACS.',
        },
      ],
    };
    onAddInvestigation(newItem);
    setNewInvOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon blue"><FileScan size={20} /></div>
          <div>
            <div className="kpi-label">X-ray</div>
            <div className="kpi-value-row">
              <span className="kpi-value">{counts['X-ray']}</span>
              <span className="kpi-trend">+2 Today</span>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon teal"><ScanLine size={20} /></div>
          <div>
            <div className="kpi-label">MRI</div>
            <div className="kpi-value-row">
              <span className="kpi-value">{counts.MRI}</span>
              <span className="kpi-trend">1.5T / 3T</span>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon green"><FileScan size={20} /></div>
          <div>
            <div className="kpi-label">CT Scan</div>
            <div className="kpi-value-row">
              <span className="kpi-value">{counts['CT Scan']}</span>
              <span className="kpi-trend">3D Recon</span>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon grey"><FlaskConical size={20} /></div>
          <div>
            <div className="kpi-label">Laboratory</div>
            <div className="kpi-value-row">
              <span className="kpi-value">{counts.Laboratory}</span>
              <span className="kpi-trend">Pre-op Panels</span>
            </div>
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
          <div className="tab-bar" role="tablist" aria-label="Investigation Modalities">
            {['All', 'X-ray', 'MRI', 'CT Scan', 'Laboratory'].map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`tab-pill ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab} ({counts[tab]})
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <div className="search-input-wrap" style={{ width: 240 }}>
              <Search size={15} />
              <input
                className="input"
                placeholder="Search patient, UHID, body part..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button type="button" className="btn btn-primary" onClick={() => setNewInvOpen(true)}>
              <Plus size={15} />
              New Investigation
            </button>
          </div>
        </div>

        <div className="table-wrap">
          <table className="clinical-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Patient Details</th>
                <th>Investigation Type</th>
                <th>Affected Body Part</th>
                <th>Requested Date</th>
                <th>Report Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv, idx) => (
                <tr key={inv.id}>
                  <td style={{ fontWeight: 600, color: 'var(--text-muted)' }}>{idx + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar-circle">{inv.initials}</div>
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{inv.patientName}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                          {inv.uhid} · {inv.age} Y / {inv.gender}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-blue" style={{ marginBottom: 4 }}>{inv.category}</span>
                    <div style={{ fontSize: 12.5, fontWeight: 600 }}>{inv.investigationType}</div>
                  </td>
                  <td><span className="badge badge-teal">{inv.affectedBodyPart}</span></td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{inv.requestedDate}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{inv.requestedTime}</div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        inv.status === 'Completed' || inv.status === 'Reports Ready' ? 'badge-green' : 'badge-blue'
                      }`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <button type="button" className="btn btn-teal btn-sm" onClick={() => setPreviewInv(inv)}>
                        <Eye size={14} />
                        Preview
                      </button>
                      <button type="button" className="btn btn-soft-blue btn-sm" onClick={() => setReportModalInv(inv)}>
                        <FileText size={14} />
                        View Report
                      </button>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => downloadInvestigationReport(inv)}>
                        <Download size={14} />
                        Download Report
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <MedicalImageViewer investigation={previewInv} onClose={() => setPreviewInv(null)} />

      <Modal
        open={Boolean(reportModalInv)}
        onClose={() => setReportModalInv(null)}
        title={reportModalInv ? `Clinical Report — ${reportModalInv.investigationType}` : ''}
        subtitle={reportModalInv ? `${reportModalInv.patientName} (${reportModalInv.uhid}) · ${reportModalInv.radiologist}` : ''}
        footer={
          reportModalInv && (
            <>
              <button type="button" className="btn btn-soft-blue" onClick={() => downloadInvestigationReport(reportModalInv)}>
                <Download size={14} />
                Download Report
              </button>
              <button type="button" className="btn btn-teal" onClick={() => setReportModalInv(null)}>Close</button>
            </>
          )
        }
      >
        {reportModalInv && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13 }}>
            <div style={{ padding: 12, borderRadius: 10, background: 'var(--bg-soft-teal)' }}>
              <strong>Impression:</strong> {reportModalInv.reportSummary}
            </div>
            <div>
              <strong>Detailed Findings:</strong>
              <ul style={{ margin: '6px 0 0', paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {reportModalInv.slides.map((s) => (
                  <li key={s.id}>
                    <strong>{s.label} ({s.viewType}):</strong> {s.findings}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={newInvOpen} onClose={() => setNewInvOpen(false)} title="Request New Investigation / Imaging">
        <form onSubmit={handleCreateInv} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-grid-2">
            <div className="form-field">
              <label className="form-label">Patient Name</label>
              <input className="input" required value={patientName} onChange={(e) => setPatientName(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Modality / Tab</label>
              <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="X-ray">X-ray</option>
                <option value="MRI">MRI</option>
                <option value="CT Scan">CT Scan</option>
                <option value="Laboratory">Laboratory</option>
              </select>
            </div>
            <div className="form-field">
              <label className="form-label">Investigation Type</label>
              <input className="input" required value={invType} onChange={(e) => setInvType(e.target.value)} />
            </div>
            <div className="form-field">
              <label className="form-label">Affected Body Part</label>
              <input className="input" required value={bodyPart} onChange={(e) => setBodyPart(e.target.value)} />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={() => setNewInvOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Submit Request</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
