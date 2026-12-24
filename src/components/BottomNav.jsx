import { NAV_ITEMS } from './navItems';

export const BottomNav = ({ activeModule, onNavigate, visible }) => {
  return (
    <div className={`bottom-nav-wrap ${visible ? '' : 'is-hidden'}`} aria-label="Floating Bottom Navigation">
      <nav className="bottom-nav">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`bottom-nav-item ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={15} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
