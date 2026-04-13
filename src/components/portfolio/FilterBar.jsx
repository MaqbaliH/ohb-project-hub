import { Search, X } from 'lucide-react';
import { PHASES, PHASE_LABELS, PROJECT_STATUSES, CLASSIFICATIONS, HEALTH_OPTIONS } from '../../utils/constants';

const EMPTY_FILTERS = { search: '', phase: '', classification: '', health: '', status: '' };

export default function FilterBar({ filters, onFilterChange }) {
  const hasFilters = Object.values(filters).some(v => v);

  const selectStyle = {
    padding: '6px 10px',
    borderRadius: 6,
    border: '1px solid #E5E7EB',
    fontSize: 13,
    color: '#374151',
    background: '#fff',
    cursor: 'pointer',
    minWidth: 120,
  };

  return (
    <div style={styles.bar}>
      <div style={styles.searchWrap}>
        <Search size={15} color="#9CA3AF" style={{ position: 'absolute', left: 10, top: 8 }} />
        <input
          type="text"
          placeholder="Search projects..."
          value={filters.search || ''}
          onChange={e => onFilterChange({ ...filters, search: e.target.value })}
          style={styles.searchInput}
        />
      </div>
      <div style={styles.filters}>
        <select
          value={filters.phase || ''}
          onChange={e => onFilterChange({ ...filters, phase: e.target.value })}
          style={selectStyle}
        >
          <option value="">All Phases</option>
          {PHASES.map(p => <option key={p} value={p}>{p} — {PHASE_LABELS[p]}</option>)}
        </select>
        <select
          value={filters.classification || ''}
          onChange={e => onFilterChange({ ...filters, classification: e.target.value })}
          style={selectStyle}
        >
          <option value="">All Types</option>
          {CLASSIFICATIONS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select
          value={filters.health || ''}
          onChange={e => onFilterChange({ ...filters, health: e.target.value })}
          style={selectStyle}
        >
          <option value="">All Health</option>
          {HEALTH_OPTIONS.map(h => <option key={h} value={h}>{h}</option>)}
        </select>
        <select
          value={filters.status || ''}
          onChange={e => onFilterChange({ ...filters, status: e.target.value })}
          style={selectStyle}
        >
          <option value="">All Statuses</option>
          {PROJECT_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        {hasFilters && (
          <button
            onClick={() => onFilterChange(EMPTY_FILTERS)}
            style={styles.clearBtn}
            title="Clear all filters"
          >
            <X size={13} />
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  bar: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  searchWrap: {
    position: 'relative',
    flex: '1 1 220px',
    maxWidth: 300,
  },
  searchInput: {
    width: '100%',
    padding: '7px 10px 7px 32px',
    borderRadius: 6,
    border: '1px solid #E5E7EB',
    fontSize: 13,
    outline: 'none',
  },
  filters: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  clearBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    padding: '6px 10px',
    borderRadius: 6,
    border: '1px solid #FECACA',
    background: '#FEF2F2',
    color: '#DC2626',
    fontSize: 12,
    fontWeight: 500,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
};
