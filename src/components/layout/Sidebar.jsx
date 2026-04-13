import { LayoutDashboard, FolderKanban, CalendarRange, FileBarChart, Download, Upload, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'schedule', label: 'Schedule', icon: CalendarRange },
  { id: 'reports', label: 'Reports', icon: FileBarChart, disabled: true },
];

export default function Sidebar({ currentView, onNavigate, onExport, onImport }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside style={styles.sidebar(collapsed)}>
      <div style={styles.logo}>
        <div style={styles.logoIcon}>OHB</div>
        {!collapsed && <span style={styles.logoText}>Project Hub</span>}
      </div>

      <nav style={styles.nav}>
        {NAV_ITEMS.map(item => {
          const Icon = item.icon;
          const active = currentView === item.id || (item.id === 'dashboard' && currentView === 'project-detail');
          return (
            <button
              key={item.id}
              onClick={() => !item.disabled && onNavigate(item.id)}
              style={{
                ...styles.navItem,
                ...(active ? styles.navItemActive : {}),
                ...(item.disabled ? styles.navItemDisabled : {}),
              }}
              title={collapsed ? item.label : item.disabled ? `${item.label} (Coming Soon)` : undefined}
            >
              <Icon size={18} />
              {!collapsed && (
                <span style={{ flex: 1 }}>{item.label}</span>
              )}
              {!collapsed && item.disabled && (
                <span style={styles.comingSoon}>Soon</span>
              )}
            </button>
          );
        })}
      </nav>

      <div style={styles.bottom}>
        <button onClick={onExport} style={styles.navItem} title="Export Data">
          <Download size={18} />
          {!collapsed && <span>Export</span>}
        </button>
        <label style={{ ...styles.navItem, cursor: 'pointer' }} title="Import Data">
          <Upload size={18} />
          {!collapsed && <span>Import</span>}
          <input
            type="file"
            accept=".json"
            onChange={(e) => {
              if (e.target.files[0]) onImport(e.target.files[0]);
              e.target.value = '';
            }}
            style={{ display: 'none' }}
          />
        </label>
        <div style={styles.divider} />
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={styles.navItem}
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: (collapsed) => ({
    width: collapsed ? 64 : 240,
    minHeight: '100vh',
    background: '#1F2937',
    color: '#E5E7EB',
    display: 'flex',
    flexDirection: 'column',
    position: 'fixed',
    left: 0,
    top: 0,
    zIndex: 100,
    transition: 'width 200ms ease',
    overflow: 'hidden',
  }),
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '16px 16px',
    borderBottom: '1px solid #374151',
  },
  logoIcon: {
    width: 32,
    height: 32,
    borderRadius: 6,
    background: '#2E7175',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: 11,
    flexShrink: 0,
  },
  logoText: {
    fontWeight: 600,
    fontSize: 15,
    whiteSpace: 'nowrap',
    color: '#F9FAFB',
  },
  nav: {
    flex: 1,
    padding: '8px 8px',
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '8px 10px',
    borderRadius: 6,
    border: 'none',
    background: 'none',
    color: '#D1D5DB',
    fontSize: 13,
    cursor: 'pointer',
    width: '100%',
    textAlign: 'left',
    whiteSpace: 'nowrap',
    transition: 'background 150ms',
    fontFamily: 'inherit',
  },
  navItemActive: {
    background: '#2E7175',
    color: '#fff',
  },
  navItemDisabled: {
    opacity: 0.45,
    cursor: 'default',
  },
  comingSoon: {
    fontSize: 9,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    background: '#374151',
    color: '#9CA3AF',
    padding: '1px 5px',
    borderRadius: 3,
    fontWeight: 600,
  },
  bottom: {
    padding: '8px 8px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  divider: {
    height: 1,
    background: '#374151',
    margin: '6px 0',
  },
};
