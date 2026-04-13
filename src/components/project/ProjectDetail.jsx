import { useState } from 'react';
import Badge from '../common/Badge';
import GanttChart from '../schedule/GanttChart';
import PhaseProgress from '../phase-gate/PhaseProgress';
import RaidRegister from '../raid/RaidRegister';
import { PHASE_LABELS } from '../../utils/constants';
import { formatDate } from '../../utils/workingDays';
import { Calendar, User, Building2, Shield, Edit3, Trash2, AlertTriangle } from 'lucide-react';

const TABS = ['Overview', 'Schedule', 'Phase Gates', 'RAID'];

export default function ProjectDetail({
  project, milestones, phaseGates, raidItems,
  onUpdateMilestone, onToggleDeliverable, onRequestReview,
  onApproveGate, onRejectGate, onEditProject, onDeleteProject,
  onAddRaid, onUpdateRaid, onDeleteRaid, onCloseRaid, onReopenRaid,
}) {
  const [activeTab, setActiveTab] = useState('Overview');
  const p = project;
  const projectMilestones = milestones.filter(m => m.projectId === p.id);
  const projectGates = phaseGates.filter(g => g.projectId === p.id);

  return (
    <div>
      {/* Project header card */}
      <div style={styles.headerCard}>
        <div style={styles.headerTop}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={styles.code}>{p.code}</span>
              <Badge variant={p.classification === 'Light' ? 'gold' : 'teal'} size="xs">{p.classification}</Badge>
              <Badge variant={p.health} dot size="sm">{p.health}</Badge>
              <Badge variant={p.status === 'Active' ? 'teal' : 'gray'} size="xs">{p.status}</Badge>
            </div>
            <h2 style={styles.projectName}>{p.name}</h2>
            <p style={styles.desc}>{p.description}</p>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {onEditProject && (
              <button onClick={() => onEditProject(p)} style={styles.editBtn}>
                <Edit3 size={14} /> Edit
              </button>
            )}
            {onDeleteProject && (
              <button
                onClick={() => {
                  if (window.confirm(`Delete "${p.name}"? This cannot be undone.`)) {
                    onDeleteProject(p.id);
                  }
                }}
                style={styles.deleteBtn}
              >
                <Trash2 size={14} /> Delete
              </button>
            )}
          </div>
        </div>

        <div style={styles.metaGrid}>
          <MetaItem icon={User} label="PM" value={p.projectManager} />
          <MetaItem icon={Building2} label="Sponsor" value={p.sponsor} />
          <MetaItem icon={Calendar} label="Start" value={formatDate(p.startDate, 'medium')} />
          <MetaItem icon={Calendar} label="Target End" value={formatDate(p.targetEndDate, 'medium')} />
          <MetaItem icon={Calendar} label="Baseline End" value={formatDate(p.baselineEndDate, 'medium')} />
          <MetaItem icon={Shield} label="Phase" value={`${p.currentPhase} — ${PHASE_LABELS[p.currentPhase]}`} />
        </div>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{ ...styles.tab, ...(activeTab === tab ? styles.tabActive : {}) }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div style={styles.tabContent}>
        {activeTab === 'Overview' && (
          <OverviewTab project={p} milestones={projectMilestones} gates={projectGates} />
        )}
        {activeTab === 'Schedule' && (
          <GanttChart
            project={p}
            milestones={projectMilestones}
            onUpdateMilestone={onUpdateMilestone}
          />
        )}
        {activeTab === 'Phase Gates' && (
          <PhaseProgress
            project={p}
            phaseGates={projectGates}
            onToggleDeliverable={onToggleDeliverable}
            onRequestReview={onRequestReview}
            onApproveGate={onApproveGate}
            onRejectGate={onRejectGate}
          />
        )}
        {activeTab === 'RAID' && (
          <RaidRegister
            projectId={p.id}
            raidItems={raidItems}
            onAdd={onAddRaid}
            onUpdate={onUpdateRaid}
            onDelete={onDeleteRaid}
            onClose={onCloseRaid}
            onReopen={onReopenRaid}
          />
        )}
      </div>
    </div>
  );
}

function MetaItem({ icon: Icon, label, value }) {
  return (
    <div style={styles.metaItem}>
      <Icon size={13} color="#9CA3AF" />
      <span style={styles.metaLabel}>{label}:</span>
      <span style={styles.metaValue}>{value}</span>
    </div>
  );
}

function OverviewTab({ project, milestones, gates }) {
  const upcomingMs = milestones
    .filter(m => m.status !== 'Completed')
    .sort((a, b) => new Date(a.plannedDate) - new Date(b.plannedDate))
    .slice(0, 5);

  const currentGate = gates.find(g => g.phase === project.currentPhase);
  const completedDels = currentGate ? currentGate.deliverables.filter(d => d.completed).length : 0;
  const totalDels = currentGate ? currentGate.deliverables.length : 0;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      <div style={styles.overviewCard}>
        <h4 style={styles.overviewTitle}>Upcoming Milestones</h4>
        {upcomingMs.length === 0 ? (
          <p style={styles.emptyText}>No upcoming milestones</p>
        ) : (
          upcomingMs.map(m => (
            <div key={m.id} style={styles.msRow}>
              <Badge variant={m.status === 'Delayed' ? 'Red' : m.status === 'In Progress' ? 'Amber' : 'gray'} size="xs">
                {m.status}
              </Badge>
              <span style={styles.msName}>{m.name}</span>
              <span style={styles.msDate}>{formatDate(m.plannedDate, 'short')}</span>
            </div>
          ))
        )}
      </div>
      <div style={styles.overviewCard}>
        <h4 style={styles.overviewTitle}>Current Phase Deliverables</h4>
        <p style={{ fontSize: 13, color: '#6B7280', margin: '0 0 8px' }}>
          {project.currentPhase} — {PHASE_LABELS[project.currentPhase]}
        </p>
        <div style={styles.progressBar}>
          <div style={{ ...styles.progressFill, width: totalDels > 0 ? `${(completedDels / totalDels) * 100}%` : '0%' }} />
        </div>
        <p style={{ fontSize: 12, color: '#6B7280', margin: '4px 0 0' }}>
          {completedDels} / {totalDels} deliverables complete
        </p>
      </div>
      <div style={{ ...styles.overviewCard, gridColumn: '1 / -1' }}>
        <h4 style={styles.overviewTitle}>Team</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 8 }}>
          {[
            { role: 'Project Manager', name: project.projectManager },
            { role: 'Sponsor', name: project.sponsor },
            { role: 'Business Lead', name: project.businessLead },
            { role: 'Technical Lead', name: project.technicalLead },
          ].map(t => (
            <div key={t.role} style={styles.teamCard}>
              <span style={{ fontSize: 11, color: '#9CA3AF' }}>{t.role}</span>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{t.name || 'TBD'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RaidPlaceholder() {
  return (
    <div style={{
      background: '#fff',
      borderRadius: 8,
      border: '1px solid #E5E7EB',
      padding: 40,
      textAlign: 'center',
    }}>
      <AlertTriangle size={40} color="#D1D5DB" style={{ marginBottom: 12 }} />
      <h3 style={{ fontSize: 16, fontWeight: 600, color: '#374151', margin: '0 0 6px' }}>
        RAID Register
      </h3>
      <p style={{ fontSize: 13, color: '#9CA3AF', margin: '0 0 16px', maxWidth: 400, marginInline: 'auto' }}>
        Risks, Assumptions, Issues, and Dependencies tracking will be available in a future release.
      </p>
      <div style={{
        display: 'inline-flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center',
      }}>
        {['Risks', 'Assumptions', 'Issues', 'Dependencies'].map(type => (
          <span key={type} style={{
            padding: '4px 12px',
            borderRadius: 6,
            border: '1px solid #E5E7EB',
            fontSize: 12,
            color: '#6B7280',
            background: '#F9FAFB',
          }}>
            {type}
          </span>
        ))}
      </div>
    </div>
  );
}

const styles = {
  headerCard: {
    background: '#fff',
    borderRadius: 10,
    border: '1px solid #E5E7EB',
    padding: 20,
    marginBottom: 16,
  },
  headerTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  code: { fontSize: 12, fontWeight: 600, color: '#6B7280', letterSpacing: '0.5px' },
  projectName: { fontSize: 18, fontWeight: 600, margin: '4px 0 2px', color: '#111827' },
  desc: { fontSize: 13, color: '#6B7280', margin: 0, lineHeight: 1.5 },
  editBtn: {
    display: 'flex', alignItems: 'center', gap: 4,
    padding: '6px 12px', borderRadius: 6, border: '1px solid #E5E7EB',
    background: '#fff', color: '#374151', fontSize: 12, cursor: 'pointer', whiteSpace: 'nowrap',
  },
  deleteBtn: {
    display: 'flex', alignItems: 'center', gap: 4,
    padding: '6px 12px', borderRadius: 6, border: '1px solid #FECACA',
    background: '#FEF2F2', color: '#DC2626', fontSize: 12, cursor: 'pointer', whiteSpace: 'nowrap',
  },
  metaGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '6px 16px',
  },
  metaItem: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#374151' },
  metaLabel: { color: '#9CA3AF', minWidth: 40 },
  metaValue: { fontWeight: 500 },
  tabs: {
    display: 'flex',
    gap: 0,
    borderBottom: '2px solid #E5E7EB',
    marginBottom: 16,
  },
  tab: {
    padding: '10px 20px',
    border: 'none',
    background: 'none',
    fontSize: 13,
    fontWeight: 500,
    color: '#6B7280',
    cursor: 'pointer',
    borderBottom: '2px solid transparent',
    marginBottom: -2,
    transition: 'color 150ms, border-color 150ms',
  },
  tabActive: {
    color: '#2E7175',
    borderBottomColor: '#2E7175',
  },
  tabContent: {},
  overviewCard: {
    background: '#fff',
    borderRadius: 8,
    border: '1px solid #E5E7EB',
    padding: 16,
  },
  overviewTitle: { fontSize: 14, fontWeight: 600, margin: '0 0 12px', color: '#111827' },
  emptyText: { fontSize: 13, color: '#9CA3AF', margin: 0 },
  msRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '6px 0',
    borderBottom: '1px solid #F3F4F6',
  },
  msName: { flex: 1, fontSize: 13 },
  msDate: { fontSize: 12, color: '#9CA3AF' },
  progressBar: {
    height: 8,
    background: '#F3F4F6',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    background: '#2E7175',
    borderRadius: 4,
    transition: 'width 300ms ease',
  },
  teamCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    padding: '8px 10px',
    background: '#F9FAFB',
    borderRadius: 6,
  },
};
