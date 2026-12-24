import { useEffect, useRef, useState } from 'react';
import {
  INITIAL_ADMISSIONS,
  INITIAL_APPOINTMENTS,
  INITIAL_INVESTIGATIONS,
  INITIAL_PATIENTS,
  INITIAL_POSTOP,
  INITIAL_REPORTS,
  INITIAL_SURGERIES,
} from './data/mockData';
import { TopHeader } from './components/TopHeader';
import { BottomNav } from './components/BottomNav';
import { Modal } from './components/Modal';
import { DashboardPage } from './pages/DashboardPage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { PatientEmrPage } from './pages/PatientEmrPage';
import { PatientManagementPage } from './pages/PatientManagementPage';
import { InvestigationsPage } from './pages/InvestigationsPage';
import { SurgeriesPage } from './pages/SurgeriesPage';
import { PostOpCarePage } from './pages/PostOpCarePage';
import { ReportsPage } from './pages/ReportsPage';

export function App() {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [emrPatientId, setEmrPatientId] = useState(null);
  const [isScrolledDown, setIsScrolledDown] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [investigations, setInvestigations] = useState(INITIAL_INVESTIGATIONS);
  const [surgeries, setSurgeries] = useState(INITIAL_SURGERIES);
  const [postOpRecords, setPostOpRecords] = useState(INITIAL_POSTOP);
  const [admissions] = useState(INITIAL_ADMISSIONS);
  const [reports] = useState(INITIAL_REPORTS);

  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 24) {
        setIsScrolledDown(false);
      } else if (currentY > lastScrollY.current + 6) {
        setIsScrolledDown(true);
      } else if (currentY < lastScrollY.current - 6) {
        setIsScrolledDown(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (mod) => {
    setEmrPatientId(null);
    setActiveModule(mod);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEmr = (patientId) => {
    setEmrPatientId(patientId);
    setActiveModule('appointments');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateAppointmentStatus = (appointmentId, status) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === appointmentId ? { ...a, status } : a))
    );
  };

  const handleAddAppointment = (apt) => {
    setAppointments((prev) => [apt, ...prev]);
  };

  const handleUpdatePatient = (updated) => {
    setPatients((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleAddPatient = (patient) => {
    setPatients((prev) => [patient, ...prev]);
  };

  const handleAddInvestigation = (inv) => {
    setInvestigations((prev) => [inv, ...prev]);
  };

  const handleAddSurgery = (surg) => {
    setSurgeries((prev) => [surg, ...prev]);
  };

  const handleUpdateSurgery = (updated) => {
    setSurgeries((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  };

  const handleUpdatePostOp = (updated) => {
    setPostOpRecords((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  };

  const activeEmrPatient = emrPatientId
    ? patients.find((p) => p.id === emrPatientId) || patients[0]
    : null;

  return (
    <div className="app-shell">
      <TopHeader
        activeModule={activeModule}
        onNavigate={handleNavigate}
        hidden={isScrolledDown}
        onLogoutClick={() => setLogoutModalOpen(true)}
      />

      <main className={`page-container ${activeModule === 'reports' ? 'page-container-reports' : ''}`}>
        {activeEmrPatient ? (
          <PatientEmrPage
            patient={activeEmrPatient}
            patientInvestigations={investigations.filter(
              (inv) => inv.patientId === activeEmrPatient.id
            )}
            onBackToAppointments={() => {
              setEmrPatientId(null);
              setActiveModule('appointments');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onUpdatePatient={handleUpdatePatient}
          />
        ) : (
          <>
            {activeModule === 'dashboard' && (
              <DashboardPage
                patients={patients}
                appointments={appointments}
                surgeries={surgeries}
                investigations={investigations}
                admissions={admissions}
                onNavigate={handleNavigate}
                onOpenEmr={handleOpenEmr}
              />
            )}
            {activeModule === 'appointments' && (
              <AppointmentsPage
                appointments={appointments}
                onUpdateStatus={handleUpdateAppointmentStatus}
                onAddAppointment={handleAddAppointment}
                onOpenEmr={handleOpenEmr}
              />
            )}
            {activeModule === 'patients' && (
              <PatientManagementPage
                patients={patients}
                onAddPatient={handleAddPatient}
                onOpenEmr={handleOpenEmr}
              />
            )}
            {activeModule === 'investigations' && (
              <InvestigationsPage
                investigations={investigations}
                onAddInvestigation={handleAddInvestigation}
              />
            )}
            {activeModule === 'surgeries' && (
              <SurgeriesPage
                surgeries={surgeries}
                onAddSurgery={handleAddSurgery}
                onUpdateSurgery={handleUpdateSurgery}
              />
            )}
            {activeModule === 'postop' && (
              <PostOpCarePage
                records={postOpRecords}
                onUpdateRecord={handleUpdatePostOp}
              />
            )}
            {activeModule === 'reports' && (
              <ReportsPage
                reports={reports}
                patients={patients}
                appointments={appointments}
                surgeries={surgeries}
                investigations={investigations}
                postOpRecords={postOpRecords}
                admissions={admissions}
              />
            )}
          </>
        )}
      </main>

      <BottomNav
        activeModule={activeModule}
        onNavigate={handleNavigate}
        visible={isScrolledDown}
      />

      <Modal
        open={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        title="Sign Out — Dr. Ashraf M."
        subtitle="BloomLife Hospital · Orthopaedics & Surgeries"
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setLogoutModalOpen(false)}>
              Stay Signed In
            </button>
            <button
              type="button"
              className="btn btn-teal"
              onClick={() => {
                setLogoutModalOpen(false);
                handleNavigate('dashboard');
              }}
            >
              Confirm Sign Out
            </button>
          </>
        }
      >
        <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
          Your clinical session and unsaved ward notes will be securely locked. Are you sure you want to sign out of the Orthopaedics &amp; Surgeries Console?
        </p>
      </Modal>
    </div>
  );
}

export default App;
