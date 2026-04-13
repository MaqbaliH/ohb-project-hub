import { Plus, ArrowLeft, ChevronRight, UserCircle } from 'lucide-react';

export default function Header({ title, subtitle, breadcrumb, onBack, onAction, actionLabel, sidebarCollapsed }) {
  return (
    <header style={{ ...styles.header, marginLeft: sidebarCollapsed ? 64 : 240 }}>
      <div style={styles.left}>
        {onBack && (
          <button onClick={onBack} style={styles.backBtn}>
            <ArrowLeft size={18} />
          </button>
        )}
        <div>
          {breadcrumb && breadcrumb.length > 0 && (
            <div style={styles.breadcrumb}>
              {breadcrumb.map((item, i) => (
                <span key={i} style={styles.breadcrumbItem}>
                  {item.onClick ? (
                    <button onClick={item.onClick} style={styles.breadcrumbLink}>{item.label}</button>
                  ) : (
                    <span style={styles.breadcrumbCurrent}>{item.label}</span>
                  )}
                  {i < breadcrumb.length - 1 && <ChevronRight size={12} color="#9CA3AF" />}
                </span>
              ))}
            </div>
          )}
          <h1 style={styles.title}>{title}</h1>
          {subtitle && <p style={styles.subtitle}>{subtitle}</p>}
        </div>
      </div>
      <div style={styles.right}>
        {onAction && (
          <button onClick={onAction} style={styles.actionBtn}>
            <Plus size={16} />
            {actionLabel || 'Add'}
          </button>
        )}
        <div style={styles.avatar} title="User">
          <UserCircle size={28} color="#9CA3AF" />
        </div>
      </div>
    </header>
  );
}

const styles = {
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 24px',
    background: '#fff',
    borderBottom: '1px solid #E5E7EB',
    minHeight: 56,
    position: 'sticky',
    top: 0,
    zIndex: 50,
    transition: 'margin-left 200ms ease',
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    borderRadius: 6,
    border: '1px solid #E5E7EB',
    background: '#fff',
    cursor: 'pointer',
    color: '#374151',
  },
  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    marginBottom: 2,
  },
  breadcrumbItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
  },
  breadcrumbLink: {
    border: 'none',
    background: 'none',
    padding: 0,
    fontSize: 11,
    color: '#2E7175',
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  breadcrumbCurrent: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  title: {
    fontSize: 16,
    fontWeight: 600,
    color: '#111827',
    margin: 0,
    lineHeight: 1.3,
  },
  subtitle: {
    fontSize: 12,
    color: '#6B7280',
    margin: 0,
  },
  actionBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '7px 14px',
    borderRadius: 6,
    border: 'none',
    background: '#2E7175',
    color: '#fff',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
  },
  avatar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 36,
    height: 36,
    borderRadius: '50%',
    background: '#F3F4F6',
    cursor: 'pointer',
    flexShrink: 0,
  },
};
