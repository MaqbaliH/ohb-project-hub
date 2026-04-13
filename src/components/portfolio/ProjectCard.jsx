import { Calendar, User, ChevronRight } from 'lucide-react';
import Badge from '../common/Badge';
import { PHASE_LABELS } from '../../utils/constants';
import { formatDate } from '../../utils/workingDays';

export default function ProjectCard({ project, onClick }) {
  const p = project;
  return (
    <div style={styles.card} onClick={() => onClick(p.id)}>
      <div style={styles.top}>
        <div style={styles.codeWrap}>
          <span style={styles.code}>{p.code}</span>
          <Badge variant={p.classification === 'Light' ? 'gold' : 'teal'} size="xs">
            {p.classification}
          </Badge>
        </div>
        <Badge variant={p.health} dot size="sm">
          {p.health}
        </Badge>
      </div>

      <h4 style={styles.name}>{p.name}</h4>
      <p style={styles.desc}>{p.description}</p>

      <div style={styles.meta}>
        <Badge variant="gray" size="xs">
          {p.currentPhase} — {PHASE_LABELS[p.currentPhase]}
        </Badge>
        <Badge variant={p.status === 'Active' ? 'teal' : 'gray'} size="xs">
          {p.status}
        </Badge>
      </div>

      <div style={styles.footer}>
        <div style={styles.footerItem}>
          <User size={12} color="#9CA3AF" />
          <span>{p.projectManager}</span>
        </div>
        <div style={styles.footerItem}>
          <Calendar size={12} color="#9CA3AF" />
          <span>{formatDate(p.targetEndDate, 'short')}</span>
        </div>
        <ChevronRight size={16} color="#9CA3AF" style={{ marginLeft: 'auto' }} />
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#fff',
    borderRadius: 10,
    border: '1px solid #E5E7EB',
    padding: 16,
    cursor: 'pointer',
    transition: 'box-shadow 150ms, border-color 150ms',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  top: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  codeWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  code: {
    fontSize: 11,
    fontWeight: 600,
    color: '#6B7280',
    letterSpacing: '0.5px',
  },
  name: {
    fontSize: 14,
    fontWeight: 600,
    margin: 0,
    color: '#111827',
    lineHeight: 1.3,
  },
  desc: {
    fontSize: 12,
    color: '#6B7280',
    margin: 0,
    lineHeight: 1.4,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  meta: {
    display: 'flex',
    gap: 6,
    flexWrap: 'wrap',
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    paddingTop: 8,
    borderTop: '1px solid #F3F4F6',
    fontSize: 11,
    color: '#6B7280',
  },
  footerItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
};
