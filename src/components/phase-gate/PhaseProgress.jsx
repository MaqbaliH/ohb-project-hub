import { PHASES, PHASE_LABELS } from '../../utils/constants';
import Badge from '../common/Badge';
import { CheckCircle, Clock, XCircle, Send, ChevronDown, ChevronRight, Check, Circle, FileText, ExternalLink } from 'lucide-react';
import { useState } from 'react';

export default function PhaseProgress({ project, phaseGates, onToggleDeliverable, onRequestReview, onApproveGate, onRejectGate }) {
  const [expandedPhase, setExpandedPhase] = useState(project.currentPhase);

  return (
    <div>
      {/* Phase progress bar */}
      <div style={styles.progressBar}>
        {PHASES.map((phase, i) => {
          const gate = phaseGates.find(g => g.phase === phase);
          const isCurrent = phase === project.currentPhase;
          const isApproved = gate?.reviewStatus === 'Approved';
          const phaseIndex = PHASES.indexOf(phase);
          const currentIndex = PHASES.indexOf(project.currentPhase);
          const isPast = phaseIndex < currentIndex;

          return (
            <div key={phase} style={styles.phaseStep}>
              <div style={{
                ...styles.stepCircle,
                background: isApproved || isPast ? '#2E7175' : isCurrent ? '#0D8797' : '#E5E7EB',
                color: isApproved || isPast || isCurrent ? '#fff' : '#9CA3AF',
                border: isCurrent ? '2px solid #C8962E' : '2px solid transparent',
              }}>
                {isApproved || isPast ? <Check size={14} /> : phaseIndex + 1}
              </div>
              <span style={{
                fontSize: 11,
                fontWeight: isCurrent ? 600 : 400,
                color: isCurrent ? '#2E7175' : '#6B7280',
                textAlign: 'center',
              }}>
                {phase}<br />{PHASE_LABELS[phase]}
              </span>
              {i < PHASES.length - 1 && (
                <div style={{
                  ...styles.connector,
                  background: isPast || isApproved ? '#2E7175' : '#E5E7EB',
                }} />
              )}
            </div>
          );
        })}
      </div>

      {/* Phase gate cards */}
      <div style={styles.gateList}>
        {PHASES.map(phase => {
          const gate = phaseGates.find(g => g.phase === phase);
          const isExpanded = expandedPhase === phase;
          const phaseIndex = PHASES.indexOf(phase);
          const currentIndex = PHASES.indexOf(project.currentPhase);
          const isFuture = phaseIndex > currentIndex;

          if (!gate && isFuture) {
            return (
              <div key={phase} style={{ ...styles.gateCard, opacity: 0.5 }}>
                <div style={styles.gateHeader} onClick={() => setExpandedPhase(isExpanded ? null : phase)}>
                  <Circle size={14} color="#D1D5DB" />
                  <span style={styles.gateTitle}>{phase} — {PHASE_LABELS[phase]}</span>
                  <Badge variant="gray" size="xs">Future</Badge>
                </div>
              </div>
            );
          }

          if (!gate) return null;

          const completed = gate.deliverables.filter(d => d.completed).length;
          const total = gate.deliverables.length;
          const required = gate.deliverables.filter(d => d.required);
          const requiredDone = required.filter(d => d.completed).length;
          const allRequiredDone = requiredDone === required.length;
          const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

          const statusIcon = {
            Approved: <CheckCircle size={14} color="#10B981" />,
            Rejected: <XCircle size={14} color="#EF4444" />,
            'In Review': <Clock size={14} color="#F59E0B" />,
            Pending: <Clock size={14} color="#9CA3AF" />,
          }[gate.reviewStatus];

          const statusVariant = {
            Approved: 'Green',
            Rejected: 'Red',
            'In Review': 'Amber',
            Pending: 'gray',
          }[gate.reviewStatus];

          return (
            <div key={phase} style={styles.gateCard}>
              <div style={styles.gateHeader} onClick={() => setExpandedPhase(isExpanded ? null : phase)}>
                {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                {statusIcon}
                <span style={styles.gateTitle}>{phase} — {PHASE_LABELS[phase]}</span>
                <div style={{ flex: 1 }} />
                <Badge variant={statusVariant} size="xs">{gate.reviewStatus}</Badge>
                <span style={styles.pctLabel}>{pct}%</span>
                <div style={styles.miniProgress}>
                  <div style={{ ...styles.miniProgressFill, width: `${pct}%` }} />
                </div>
              </div>

              {isExpanded && (
                <div style={styles.gateBody}>
                  <div style={styles.deliverableList}>
                    {gate.deliverables.map(d => (
                      <div
                        key={d.id}
                        style={styles.deliverableRow}
                        onClick={() => gate.reviewStatus !== 'Approved' && onToggleDeliverable(gate.id, d.id)}
                      >
                        <div style={{
                          ...styles.checkbox,
                          background: d.completed ? '#2E7175' : '#fff',
                          borderColor: d.completed ? '#2E7175' : '#D1D5DB',
                        }}>
                          {d.completed && <Check size={10} color="#fff" />}
                        </div>
                        <span style={{
                          flex: 1,
                          fontSize: 13,
                          color: d.completed ? '#9CA3AF' : '#374151',
                          textDecoration: d.completed ? 'line-through' : 'none',
                        }}>
                          {d.name}
                        </span>
                        {d.required ? (
                          <Badge variant="teal" size="xs">Required</Badge>
                        ) : (
                          <Badge variant="gray" size="xs">Optional</Badge>
                        )}
                        {d.completedDate && (
                          <span style={{ fontSize: 11, color: '#9CA3AF' }}>{d.completedDate}</span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  {gate.reviewStatus === 'Pending' && (
                    <div style={styles.actions}>
                      <button
                        onClick={() => onRequestReview(gate.id)}
                        disabled={!allRequiredDone}
                        style={{
                          ...styles.actionBtn,
                          opacity: allRequiredDone ? 1 : 0.5,
                          cursor: allRequiredDone ? 'pointer' : 'not-allowed',
                        }}
                      >
                        <Send size={14} /> Request Gate Review
                      </button>
                      {!allRequiredDone && (
                        <span style={{ fontSize: 11, color: '#F59E0B' }}>
                          Complete all required deliverables first ({requiredDone}/{required.length})
                        </span>
                      )}
                    </div>
                  )}
                  {gate.reviewStatus === 'In Review' && (
                    <div style={styles.actions}>
                      <button onClick={() => onApproveGate(gate.id, 'PMO')} style={{ ...styles.actionBtn, background: '#10B981' }}>
                        <CheckCircle size={14} /> Approve Gate
                      </button>
                      <button onClick={() => onRejectGate(gate.id, 'PMO', 'Needs revision')} style={{ ...styles.actionBtn, background: '#EF4444' }}>
                        <XCircle size={14} /> Reject
                      </button>
                    </div>
                  )}
                  {gate.reviewStatus === 'Approved' && gate.reviewedBy && (
                    <div style={{ padding: '8px 0 0', fontSize: 12, color: '#6B7280' }}>
                      Approved by {gate.reviewedBy} on {gate.reviewDate}
                      {gate.reviewNotes && <span> — {gate.reviewNotes}</span>}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  progressBar: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: 0,
    padding: '24px 16px',
    background: '#fff',
    borderRadius: 8,
    border: '1px solid #E5E7EB',
    marginBottom: 16,
    position: 'relative',
  },
  phaseStep: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
    position: 'relative',
    flex: 1,
    maxWidth: 120,
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 12,
    fontWeight: 600,
    zIndex: 2,
  },
  connector: {
    position: 'absolute',
    top: 14,
    left: '60%',
    right: '-60%',
    height: 2,
    zIndex: 1,
  },
  gateList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  gateCard: {
    background: '#fff',
    borderRadius: 8,
    border: '1px solid #E5E7EB',
    overflow: 'hidden',
  },
  gateHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 14px',
    cursor: 'pointer',
    fontSize: 13,
  },
  gateTitle: {
    fontWeight: 600,
    fontSize: 13,
    color: '#111827',
  },
  pctLabel: {
    fontSize: 12,
    fontWeight: 600,
    color: '#2E7175',
    minWidth: 32,
    textAlign: 'right',
  },
  miniProgress: {
    width: 60,
    height: 6,
    background: '#F3F4F6',
    borderRadius: 3,
    overflow: 'hidden',
  },
  miniProgressFill: {
    height: '100%',
    background: '#2E7175',
    borderRadius: 3,
    transition: 'width 300ms',
  },
  gateBody: {
    padding: '0 14px 14px',
    borderTop: '1px solid #F3F4F6',
  },
  deliverableList: {
    display: 'flex',
    flexDirection: 'column',
  },
  deliverableRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 0',
    borderBottom: '1px solid #F9FAFB',
    cursor: 'pointer',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    border: '2px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'all 150ms',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    paddingTop: 12,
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
    fontSize: 12,
    fontWeight: 500,
    cursor: 'pointer',
  },
};
