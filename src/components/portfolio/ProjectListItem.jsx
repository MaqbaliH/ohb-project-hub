import { ChevronRight, Calendar, User } from 'lucide-react';
import Badge from '../common/Badge';
import { PHASE_LABELS } from '../../utils/constants';
import { formatDate } from '../../utils/workingDays';

export default function ProjectListItem({ project, onClick }) {
  const p = project;
  return (
    <div style={styles.row} onClick={() => onClick(p.id)}>
      <div style={styles.healthDot(p.health)} />
      <div style={styles.main}>
        <div style={styles.nameRow}>
          <span style={styles.code}>{p.code}</span>
          <span style={styles.name}>{p.name}</span>
        </div>
        <p style={styles.desc}>{p.description}</p>
      </div>
      <div style={styles.badges}>
        <Badge variant={p.classification === 'Light' ? 'gold' : 'teal'} size="xs">{p.classification}</Badge>
        <Badge variant="gray" size="xs">{p.currentPhase} — {PHASE_LABELS[p.currentPhase]}</Badge>
        <Badge variant={p.status === 'Active' ? 'teal' : 'gray'} size="xs">{p.status}</Badge>
      </div>
      <div style={styles.meta}>
        <div style={styles.metaItem}>
          <User size={12} color="#9CA3AF" />
          <span>{p.projectManager}</span>
        </div>
        <div style={styles.metaItem}>
          <Calendar size={12} color="#9CA3AF" />
          <span>{formatDate(p.targetEndDate, 'short')}</span>
        </div>
      </div>
      <ChevronRight size={16} color="#9CA3AF" />
    </div>
  );
}

const styles = {
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px 16px',
    background: '#fff',
    borderRadius: 8,
    border: '1px solid #E5E7EB',
    cursor: 'pointer',
    transition: 'box-shadow 150ms',
  },
  healthDot: (health) => ({
    width: 10,
    height: 10,
    borderRadius: '50%',
    flexShrink: 0,
    background: health === 'Green' ? '#10B981' : health === 'Amber' ? '#F59E0B' : '#EF4444',
  }),
  main: {
    flex: 1,
    minWidth: 0,
  },
  nameRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  code: {
    fontSize: 11,
    fontWeight: 600,
    color: '#9CA3AF',
    letterSpacing: '0.5px',
    flexShrink: 0,
  },
  name: {
    fontSize: 13,
    fontWeight: 600,
    color: '#111827',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  desc: {
    fontSize: 12,
    color: '#6B7280',
    margin: '2px 0 0',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  badges: {
    display: 'flex',
    gap: 4,
    flexShrink: 0,
  },
  meta: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    flexShrink: 0,
    minWidth: 120,
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 11,
    color: '#6B7280',
  },
};
