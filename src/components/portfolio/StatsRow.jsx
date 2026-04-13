import { FolderKanban, AlertTriangle, CheckCircle, Clock, TrendingUp } from 'lucide-react';

export default function StatsRow({ projects }) {
  const total = projects.length;
  const active = projects.filter(p => p.status === 'Active').length;
  const green = projects.filter(p => p.health === 'Green').length;
  const amber = projects.filter(p => p.health === 'Amber').length;
  const red = projects.filter(p => p.health === 'Red').length;
  const onTrackPct = active > 0 ? Math.round((green / active) * 100) : 0;

  const stats = [
    { label: 'Total Projects', value: total, icon: FolderKanban, color: '#2E7175' },
    { label: 'Active', value: active, icon: Clock, color: '#0D8797' },
    { label: 'On Track', value: green, icon: CheckCircle, color: '#10B981' },
    { label: 'At Risk', value: amber, icon: AlertTriangle, color: '#F59E0B' },
    { label: 'Critical', value: red, icon: AlertTriangle, color: '#EF4444' },
    { label: 'On Track %', value: `${onTrackPct}%`, icon: TrendingUp, color: onTrackPct >= 70 ? '#10B981' : onTrackPct >= 40 ? '#F59E0B' : '#EF4444' },
  ];

  return (
    <div style={styles.row}>
      {stats.map(s => {
        const Icon = s.icon;
        return (
          <div key={s.label} style={styles.card}>
            <div style={styles.cardTop}>
              <Icon size={16} color={s.color} />
              <span style={{ ...styles.value, color: s.color }}>{s.value}</span>
            </div>
            <span style={styles.label}>{s.label}</span>
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  row: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: 12,
    marginBottom: 20,
  },
  card: {
    background: '#fff',
    borderRadius: 8,
    padding: '14px 16px',
    border: '1px solid #E5E7EB',
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  value: {
    fontSize: 22,
    fontWeight: 700,
  },
  label: {
    fontSize: 11,
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
};
