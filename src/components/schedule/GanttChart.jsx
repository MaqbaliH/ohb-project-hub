import { useMemo, useState } from 'react';
import { PHASES, PHASE_LABELS, OHB_HOLIDAYS } from '../../utils/constants';
import { formatDate } from '../../utils/workingDays';
import Badge from '../common/Badge';
import { ChevronDown, ChevronRight, Diamond, ZoomIn, ZoomOut } from 'lucide-react';

const ROW_H = 36;
const HEADER_H = 48;
const LABEL_W = 280;

const ZOOM_LEVELS = [
  { label: 'Day', dayW: 18 },
  { label: 'Week', dayW: 6 },
  { label: 'Month', dayW: 3 },
];

const holidaySet = new Set(OHB_HOLIDAYS.map(h => h.date));
const holidayMap = Object.fromEntries(OHB_HOLIDAYS.map(h => [h.date, h.name]));

function pad(n) { return String(n).padStart(2, '0'); }
function toISO(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }

function getDateRange(project, milestones) {
  const dates = [
    new Date(project.startDate),
    new Date(project.targetEndDate),
    new Date(project.baselineEndDate),
    ...milestones.map(m => new Date(m.plannedDate)),
    ...milestones.filter(m => m.actualDate).map(m => new Date(m.actualDate)),
    ...milestones.map(m => new Date(m.baselineDate)),
  ];
  const min = new Date(Math.min(...dates));
  const max = new Date(Math.max(...dates));
  min.setDate(min.getDate() - 14);
  max.setDate(max.getDate() + 30);
  return { start: min, end: max };
}

function dayOffset(start, date) {
  return Math.round((new Date(date) - start) / (1000 * 60 * 60 * 24));
}

function getMonths(start, end, dayW) {
  const months = [];
  let current = new Date(start.getFullYear(), start.getMonth(), 1);
  while (current <= end) {
    const next = new Date(current.getFullYear(), current.getMonth() + 1, 1);
    const startOff = Math.max(0, dayOffset(start, current));
    const endOff = dayOffset(start, next > end ? end : next);
    months.push({
      label: current.toLocaleDateString('en-GB', { month: 'short', year: '2-digit' }),
      offset: startOff,
      width: (endOff - startOff) * dayW,
    });
    current = next;
  }
  return months;
}

function getWeekendAndHolidayColumns(start, totalDays, dayW) {
  const columns = [];
  for (let i = 0; i < totalDays; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    const day = d.getDay();
    const iso = toISO(d);
    const isWeekend = day === 5 || day === 6;
    const isHoliday = holidaySet.has(iso);
    if (isWeekend || isHoliday) {
      columns.push({
        x: i * dayW,
        width: dayW,
        type: isHoliday ? 'holiday' : 'weekend',
        tooltip: isHoliday ? holidayMap[iso] : (day === 5 ? 'Friday' : 'Saturday'),
      });
    }
  }
  return columns;
}

export default function GanttChart({ project, milestones, onUpdateMilestone }) {
  const [collapsedPhases, setCollapsedPhases] = useState({});
  const [zoomIdx, setZoomIdx] = useState(2); // default Month
  const dayW = ZOOM_LEVELS[zoomIdx].dayW;

  const range = useMemo(() => getDateRange(project, milestones), [project, milestones]);
  const totalDays = dayOffset(range.start, range.end);
  const months = useMemo(() => getMonths(range.start, range.end, dayW), [range, dayW]);
  const bgColumns = useMemo(() => getWeekendAndHolidayColumns(range.start, totalDays, dayW), [range, totalDays, dayW]);

  const togglePhase = (phase) => {
    setCollapsedPhases(prev => ({ ...prev, [phase]: !prev[phase] }));
  };

  const today = new Date();
  const todayX = dayOffset(range.start, today) * dayW;
  const showToday = todayX > 0 && todayX < totalDays * dayW;

  // Group milestones by phase
  const grouped = PHASES.map(phase => ({
    phase,
    milestones: milestones
      .filter(m => m.phase === phase)
      .sort((a, b) => new Date(a.plannedDate) - new Date(b.plannedDate)),
  })).filter(g => g.milestones.length > 0);

  // Compute rows
  const rows = [];
  grouped.forEach(g => {
    rows.push({ type: 'phase', phase: g.phase, count: g.milestones.length });
    if (!collapsedPhases[g.phase]) {
      g.milestones.forEach(m => rows.push({ type: 'milestone', milestone: m }));
    }
  });

  // Build milestone index for dependency lines
  const msIndex = {};
  let rowY = 0;
  rows.forEach(row => {
    if (row.type === 'milestone') {
      msIndex[row.milestone.id] = {
        x: dayOffset(range.start, row.milestone.plannedDate) * dayW,
        y: rowY * ROW_H + ROW_H / 2,
      };
    }
    rowY++;
  });

  // Compute dependency lines
  const depLines = [];
  rows.forEach(row => {
    if (row.type !== 'milestone') return;
    const m = row.milestone;
    const to = msIndex[m.id];
    if (!to) return;
    (m.predecessors || []).forEach(predId => {
      const from = msIndex[predId];
      if (!from) return;
      depLines.push({ from, to });
    });
  });

  const chartW = totalDays * dayW;
  const chartH = rows.length * ROW_H;

  return (
    <div style={styles.wrapper}>
      {/* Zoom controls */}
      <div style={styles.zoomBar}>
        <span style={{ fontSize: 12, color: '#6B7280', fontWeight: 500 }}>Zoom:</span>
        {ZOOM_LEVELS.map((z, i) => (
          <button
            key={z.label}
            onClick={() => setZoomIdx(i)}
            style={{ ...styles.zoomBtn, ...(zoomIdx === i ? styles.zoomBtnActive : {}) }}
          >
            {z.label}
          </button>
        ))}
      </div>

      <div style={styles.container}>
        {/* Labels column */}
        <div style={{ width: LABEL_W, flexShrink: 0 }}>
          <div style={{ ...styles.headerCell, width: LABEL_W }}>
            <span style={{ fontWeight: 600, fontSize: 12 }}>Milestone</span>
          </div>
          {rows.map((row) => {
            if (row.type === 'phase') {
              return (
                <div key={row.phase} style={styles.phaseRow} onClick={() => togglePhase(row.phase)}>
                  {collapsedPhases[row.phase] ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
                  <span style={styles.phaseName}>{row.phase} — {PHASE_LABELS[row.phase]}</span>
                  <Badge variant="gray" size="xs">{row.count}</Badge>
                </div>
              );
            }
            const m = row.milestone;
            return (
              <div key={m.id} style={styles.msLabel}>
                <Diamond size={10} color={m.level === 'L1' ? '#2E7175' : '#9CA3AF'} fill={m.level === 'L1' ? '#2E7175' : 'none'} />
                <span style={styles.msName}>{m.name}</span>
              </div>
            );
          })}
        </div>

        {/* Chart area */}
        <div style={styles.chartScroll}>
          {/* Month headers */}
          <div style={{ ...styles.monthHeader, width: chartW }}>
            {months.map((m, i) => (
              <div key={i} style={{ position: 'absolute', left: m.offset * dayW, width: m.width, ...styles.monthCell }}>
                {m.label}
              </div>
            ))}
          </div>

          {/* Rows with background columns */}
          <div style={{ position: 'relative', width: chartW, minHeight: chartH }}>
            {/* Weekend / holiday background columns */}
            {bgColumns.map((col, i) => (
              <div
                key={i}
                title={col.tooltip}
                style={{
                  position: 'absolute',
                  left: col.x,
                  top: 0,
                  width: col.width,
                  height: chartH,
                  background: col.type === 'holiday' ? 'rgba(200, 150, 46, 0.08)' : 'rgba(0,0,0,0.025)',
                  zIndex: 0,
                  pointerEvents: dayW >= 6 ? 'auto' : 'none',
                }}
              />
            ))}

            {/* Today line */}
            {showToday && (
              <div style={{ ...styles.todayLine, left: todayX, height: chartH }} />
            )}

            {/* Dependency lines (SVG overlay) */}
            {depLines.length > 0 && (
              <svg style={{ position: 'absolute', top: 0, left: 0, width: chartW, height: chartH, pointerEvents: 'none', zIndex: 4 }}>
                {depLines.map((line, i) => {
                  const fx = line.from.x;
                  const fy = line.from.y;
                  const tx = line.to.x;
                  const ty = line.to.y;
                  const midX = fx + (tx - fx) * 0.5;
                  return (
                    <g key={i}>
                      <path
                        d={`M ${fx} ${fy} C ${midX} ${fy}, ${midX} ${ty}, ${tx} ${ty}`}
                        fill="none"
                        stroke="#2E7175"
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                        opacity="0.5"
                      />
                      {/* Arrow head */}
                      <circle cx={tx} cy={ty} r="3" fill="#2E7175" opacity="0.5" />
                    </g>
                  );
                })}
              </svg>
            )}

            {/* Data rows */}
            {rows.map((row) => {
              if (row.type === 'phase') {
                return <div key={row.phase} style={{ ...styles.chartRow, background: 'rgba(243,244,246,0.7)', height: ROW_H }} />;
              }
              const m = row.milestone;
              const plannedX = dayOffset(range.start, m.plannedDate) * dayW;
              const baselineX = dayOffset(range.start, m.baselineDate) * dayW;
              const actualX = m.actualDate ? dayOffset(range.start, m.actualDate) * dayW : null;
              const isDelayed = m.status === 'Delayed';

              return (
                <div key={m.id} style={styles.chartRow} title={`${m.name}\nPlanned: ${formatDate(m.plannedDate)}\nBaseline: ${formatDate(m.baselineDate)}${m.actualDate ? '\nActual: ' + formatDate(m.actualDate) : ''}`}>
                  {/* Baseline marker */}
                  <div style={{
                    position: 'absolute',
                    left: baselineX - 4,
                    top: ROW_H / 2 - 4,
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    border: '2px solid #D1D5DB',
                    background: '#fff',
                    zIndex: 5,
                  }} />

                  {/* Connection line baseline->planned */}
                  {baselineX !== plannedX && (
                    <div style={{
                      position: 'absolute',
                      left: Math.min(baselineX, plannedX),
                      top: ROW_H / 2 - 1,
                      width: Math.abs(plannedX - baselineX),
                      height: 2,
                      background: isDelayed ? '#FECACA' : '#E5E7EB',
                      zIndex: 5,
                    }} />
                  )}

                  {/* Planned marker */}
                  <div style={{
                    position: 'absolute',
                    left: plannedX - 6,
                    top: ROW_H / 2 - 6,
                    width: 12,
                    height: 12,
                    transform: 'rotate(45deg)',
                    background: m.status === 'Completed' ? '#10B981' : isDelayed ? '#EF4444' : m.status === 'In Progress' ? '#F59E0B' : '#D1D5DB',
                    borderRadius: 2,
                    zIndex: 6,
                  }} />

                  {/* Actual marker */}
                  {actualX !== null && (
                    <div style={{
                      position: 'absolute',
                      left: actualX - 5,
                      top: ROW_H / 2 - 5,
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: '#2E7175',
                      border: '2px solid #fff',
                      zIndex: 7,
                    }} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div style={styles.legend}>
        <LegendItem shape="diamond" color="#D1D5DB" label="Not Started" />
        <LegendItem shape="diamond" color="#F59E0B" label="In Progress" />
        <LegendItem shape="diamond" color="#10B981" label="Completed" />
        <LegendItem shape="diamond" color="#EF4444" label="Delayed" />
        <LegendItem shape="circle" color="#D1D5DB" label="Baseline" />
        <LegendItem shape="circle" color="#2E7175" label="Actual" />
        <LegendItem shape="line" color="#EF4444" label="Today" />
        <LegendItem shape="dashedLine" color="#2E7175" label="Dependency" />
        <LegendItem shape="rect" color="rgba(0,0,0,0.06)" label="Weekend" />
        <LegendItem shape="rect" color="rgba(200,150,46,0.15)" label="Holiday" />
      </div>
    </div>
  );
}

function LegendItem({ shape, color, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#6B7280' }}>
      {shape === 'diamond' && (
        <div style={{ width: 8, height: 8, background: color, transform: 'rotate(45deg)', borderRadius: 1 }} />
      )}
      {shape === 'circle' && (
        <div style={{ width: 8, height: 8, borderRadius: '50%', border: `2px solid ${color}`, background: color === '#2E7175' ? color : '#fff' }} />
      )}
      {shape === 'line' && (
        <div style={{ width: 12, height: 2, background: color }} />
      )}
      {shape === 'dashedLine' && (
        <svg width="14" height="4"><line x1="0" y1="2" x2="14" y2="2" stroke={color} strokeWidth="1.5" strokeDasharray="3 2" /></svg>
      )}
      {shape === 'rect' && (
        <div style={{ width: 10, height: 10, background: color, borderRadius: 2, border: '1px solid #E5E7EB' }} />
      )}
      {label}
    </div>
  );
}

const styles = {
  wrapper: {
    background: '#fff',
    borderRadius: 8,
    border: '1px solid #E5E7EB',
    overflow: 'hidden',
  },
  zoomBar: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 14px',
    borderBottom: '1px solid #F3F4F6',
  },
  zoomBtn: {
    padding: '3px 10px',
    borderRadius: 4,
    border: '1px solid #E5E7EB',
    background: '#fff',
    color: '#6B7280',
    fontSize: 11,
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  zoomBtnActive: {
    background: '#2E7175',
    color: '#fff',
    borderColor: '#2E7175',
  },
  container: {
    display: 'flex',
    overflow: 'hidden',
  },
  headerCell: {
    height: HEADER_H,
    display: 'flex',
    alignItems: 'center',
    padding: '0 12px',
    borderBottom: '1px solid #E5E7EB',
    borderRight: '1px solid #E5E7EB',
    background: '#F9FAFB',
  },
  chartScroll: {
    flex: 1,
    overflowX: 'auto',
  },
  monthHeader: {
    height: HEADER_H,
    position: 'relative',
    borderBottom: '1px solid #E5E7EB',
    background: '#F9FAFB',
  },
  monthCell: {
    height: HEADER_H,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 11,
    fontWeight: 500,
    color: '#6B7280',
    borderRight: '1px solid #F3F4F6',
  },
  phaseRow: {
    height: ROW_H,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '0 12px',
    background: '#F3F4F6',
    borderBottom: '1px solid #E5E7EB',
    borderRight: '1px solid #E5E7EB',
    cursor: 'pointer',
    fontSize: 12,
    fontWeight: 600,
    color: '#374151',
  },
  phaseName: { flex: 1 },
  msLabel: {
    height: ROW_H,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '0 12px 0 28px',
    borderBottom: '1px solid #F3F4F6',
    borderRight: '1px solid #E5E7EB',
  },
  msName: {
    fontSize: 12,
    color: '#374151',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  chartRow: {
    height: ROW_H,
    position: 'relative',
    borderBottom: '1px solid #F3F4F6',
  },
  todayLine: {
    position: 'absolute',
    top: 0,
    width: 2,
    background: '#EF4444',
    zIndex: 10,
    opacity: 0.6,
  },
  legend: {
    display: 'flex',
    gap: 16,
    padding: '10px 16px',
    borderTop: '1px solid #E5E7EB',
    flexWrap: 'wrap',
  },
};
