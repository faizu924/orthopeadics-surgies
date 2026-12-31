import { useEffect, useState } from 'react';
import { Bell, LogOut, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from './navItems';

export const TopHeader = ({ activeModule, onNavigate, hidden, onLogoutClick }) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setNotifOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMobileNavigate = (id) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className={`top-header ${hidden ? 'is-hidden' : ''}`} aria-label="Primary Header">
        {/* Left: Mobile 3-line Hamburger + BloomLife Hospital Logo */}
        <div className="brand-group">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => {
              setNotifOpen(false);
              setMobileMenuOpen((prev) => !prev);
            }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <button
            type="button"
            className="brand-logo-btn"
            onClick={() => handleMobileNavigate('dashboard')}
            title="BloomLife Hospital Dashboard"
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <img
                src="/bloomlife-logo.png"
                alt="BloomLife Hospital"
                className="brand-logo-img"
                style={{ height: 34, width: 'auto', objectFit: 'contain', display: 'block' }}
              />
              <span className="brand-dept-caption" style={{ fontSize: 10.5, fontWeight: 700, color: '#0f172a', marginTop: 2 }}>
                Orthopaedics &amp; Surgeries
              </span>
            </div>
          </button>
        </div>

      {/* Centre: Pill Container with 7 Navigation Modules */}
      <nav className="header-nav" aria-label="Primary Navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`header-nav-item ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={14} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right: Avatar, Notification Bell, Logout */}
      <div className="header-actions" style={{ position: 'relative' }}>
        <div
          className="doctor-avatar"
          title="Dr. Ashraf M. — Orthopaedic Surgeon"
          style={{ width: 36, height: 36, fontSize: 12.5, background: '#e0f2fe', color: '#0284c7', border: '1px solid #bae6fd', cursor: 'default' }}
        >
          AM
        </div>

        <button
          type="button"
          className="icon-circle-btn"
          aria-label="Clinical Notifications"
          onClick={() => setNotifOpen((prev) => !prev)}
          title="Notifications"
        >
          <Bell size={16} />
          <span className="notif-dot" />
        </button>

        {notifOpen && (
          <div
            className="notif-popover"
            style={{
              position: 'absolute',
              top: '48px',
              right: '0',
              width: 'min(310px, calc(100vw - 24px))',
              background: '#ffffff',
              border: '1px solid var(--border-light)',
              borderRadius: '14px',
              boxShadow: 'var(--shadow-float)',
              padding: '14px',
              zIndex: 60,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 700 }}>Clinical Alerts &amp; Updates</span>
              <button type="button" className="link-btn" onClick={() => setNotifOpen(false)} style={{ fontSize: 11 }}>
                Close
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ padding: '8px 10px', borderRadius: 10, background: 'var(--bg-soft-red)', fontSize: 12 }}>
                <strong style={{ color: 'var(--red-600)' }}>OT-01 Update:</strong> Mani Wilson ACL Reconstruction in progress.
              </div>
              <div style={{ padding: '8px 10px', borderRadius: 10, background: 'var(--bg-soft-blue)', fontSize: 12 }}>
                <strong style={{ color: 'var(--blue-600)' }}>Radiology:</strong> Arun Kumar Knee X-ray report signed.
              </div>
              <div style={{ padding: '8px 10px', borderRadius: 10, background: 'var(--bg-pastel-green)', fontSize: 12 }}>
                <strong style={{ color: 'var(--green-600)' }}>Discharge:</strong> James M cleared for discharge planning.
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          className="icon-circle-btn"
          aria-label="Logout"
          title="Sign Out"
          onClick={onLogoutClick}
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>

      {/* Mobile Navigation Drawer (only rendered/visible on mobile viewports) */}
      {mobileMenuOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          role="presentation"
        >
          <nav
            className="mobile-drawer"
            aria-label="Mobile Navigation"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-drawer-header">
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>
                  Navigation
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                  Dr. Ashraf M. · Orthopaedics
                </div>
              </div>
              <button
                type="button"
                className="icon-circle-btn"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={16} />
              </button>
            </div>

            <div className="mobile-drawer-list">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeModule === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleMobileNavigate(item.id)}
                    className={`mobile-drawer-item ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
