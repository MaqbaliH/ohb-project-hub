import { useState, useMemo } from 'react';
import Badge from '../common/Badge';
import { PHASE_LABELS } from '../../utils/constants';
import { formatDate } from '../../utils/workingDays';
import { ChevronRight, Diamond, AlertTriangle, Calendar } from 'lucide-react';

export default function ScheduleOverview({ projects, milestones, onSelectProject }) {
  const [filter, setFilter] = useState('all');

  const allMilestones = useMemo(() => {
    let list = milestones
      .map(m => ({
        ...m,
        project: projects.find(p => p.id === m.projectId),
      }))
      .filter(m => m.project);

    if (filter === 'delayed') list = list.filter(m => m.status === 'Delayed');
    if (filter === 'upcoming') list = list.filter(m => m.status !== 'Completed' && m.status !== 'Delayed');
    if (filter === 'completed') list = list.filter(m => m.status === 'Completed');

    return list.sort((a, b) => new Date(a.plannedDate) - new Date(b.plannedDate));
  }, [milestones, projects, filter]);

  const delayed = milestones.filter(m => m.status === 'Delayed').length;
  const upcoming = milestones.filter(m => m.status === 'Not Started' || m.status === 'In Progress').length;

  return (
    <div>
      {/* Summary cards */}
      <div style={styles.summaryRow}>
        <div style={styles.summaryCard}>
          <AlertTriangle size={16} color="#EF4444" />
          <span style={{ fontSize: 20, fontWeight: 700, color: '#EF4444' }}>{delayed}</span>
          <span style={styles.summaryLabel}>Delayed</span>
        </div>
        <div style={styles.summaryCard}>
          <Calendar size={16} color="#F59E0B" />
          <span style={{ fontSize: 20, fontWeight: 700, color: '#F59E0B' }}>{upcoming}</span>
          <span style={styles.summaryLabel}>Upcoming</span>
        </div>
        <div style={styles.summaryCard}>
          <Diamond size={16} color="#2E7175" />
          <span style={{ fontSize: 20, fontWeight: 700, color: '#2E7175' }}>{milestones.length}</span>
          <span style={styles.summaryLabel}>Total Milestones</span>
        </div>
      </div>

      {/* Filter tabs */}
      <div style={styles.filterRow}>
        {[
          { id: 'all', label: 'All Milestones' },
          { id: 'delayed', label: 'Delayed' },
          { id: 'upcoming', label: 'Upcoming' },
          { id: 'completed', label: 'Completed' },
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            style={{ ...styles.filterBtn, ...(filter === f.id ? styles.filterBtnActive : {}) }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Milestone list */}
      <div style={styles.list}>
        {allMilestones.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, color: '#9CA3AF', fontSize: 13 }}>
            No milestones match this filter.
          </div>
        ) : (
          allMilestones.map(m => (
            <div
              key={m.id}
              style={styles.row}
              onClick={() => onSelectProject(m.projectId)}
            >
              <div style={{
                ...styles.statusDot,
                background: m.status === 'Completed' ? '#10B981' : m.status === 'Delayed' ? '#EF4444' : m.status === 'In Progress' ? '#F59E0B' : '#D1D5DB',
              }} />
              <div style={styles.main}>
                <span style={styles.msName}>{m.name}</span>
                <span style={styles.projectName}>{m.project.code} — {m.project.name}</span>
              </div>
              <Badge variant="gray" size="xs">{m.phase} — {PHASE_LABELS[m.phase]}</Badge>
              <Badge
                variant={m.status === 'Delayed' ? 'Red' : m.status === 'Completed' ? 'Green' : m.status === 'In Progress' ? 'Amber' : 'gray'}
                size="xs"
              >
                {m.status}
              </Badge>
              <span style={styles.date}>{formatDate(m.plannedDate, 'medium')}</span>
              <span style={styles.owner}>{m.owner}</span>
              <ChevronRight size={14} color="#D1D5DB" />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  summaryRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 12,
    marginBottom: 20,
  },
  summaryCard: {
    background: '#fff',
    borderRadius: 8,
    border: '1px solid #E5E7EB',
    padding: '14px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  summaryLabel: {
    fontSize: 11,
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  filterRow: {
    display: 'flex',
    gap: 4,
    marginBottom: 12,
    borderBottom: '2px solid #E5E7EB',
  },
  filterBtn: {
    padding: '8px 16px',
    border: 'none',
    background: 'none',
    fontSize: 13,
    fontWeight: 500,
    color: '#6B7280',
    cursor: 'pointer',
    borderBottom: '2px solid transparent',
    marginBottom: -2,
    fontFamily: 'inherit',
  },
  filterBtnActive: {
    color: '#2E7175',
    borderBottomColor: '#2E7175',
  },
  list: {
    background: '#fff',
    borderRadius: 8,
    border: '1px solid #E5E7EB',
    overflow: 'hidden',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 14px',
    borderBottom: '1px solid #F3F4F6',
    cursor: 'pointer',
    transition: 'background 100ms',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    flexShrink: 0,
  },
  main: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
  },
  msName: {
    fontSize: 13,
    fontWeight: 500,
    color: '#111827',
  },
  projectName: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  date: {
    fontSize: 12,
    color: '#6B7280',
    minWidth: 80,
    textAlign: 'right',
  },
  owner: {
    fontSize: 12,
    color: '#6B7280',
    minWidth: 100,
  },
};
