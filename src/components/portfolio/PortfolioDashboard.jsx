import { useState, useMemo } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import StatsRow from './StatsRow';
import FilterBar from './FilterBar';
import ProjectCard from './ProjectCard';
import ProjectListItem from './ProjectListItem';

export default function PortfolioDashboard({ projects, onSelectProject }) {
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState('grid');

  const filtered = useMemo(() => {
    let list = [...projects];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.projectManager.toLowerCase().includes(q) ||
        p.sponsor.toLowerCase().includes(q)
      );
    }
    if (filters.phase) list = list.filter(p => p.currentPhase === filters.phase);
    if (filters.classification) list = list.filter(p => p.classification === filters.classification);
    if (filters.health) list = list.filter(p => p.health === filters.health);
    if (filters.status) list = list.filter(p => p.status === filters.status);

    list.sort((a, b) => {
      switch (sortBy) {
        case 'name': return a.name.localeCompare(b.name);
        case 'startDate': return new Date(a.startDate) - new Date(b.startDate);
        case 'health': {
          const order = { Red: 0, Amber: 1, Green: 2 };
          return (order[a.health] ?? 3) - (order[b.health] ?? 3);
        }
        case 'phase': return a.currentPhase.localeCompare(b.currentPhase);
        default: return 0;
      }
    });

    return list;
  }, [projects, filters, sortBy]);

  return (
    <div>
      <StatsRow projects={projects} />
      <div style={styles.toolbar}>
        <FilterBar filters={filters} onFilterChange={setFilters} />
        <div style={styles.toolbarRight}>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            style={styles.sortSelect}
          >
            <option value="name">Sort: Name</option>
            <option value="startDate">Sort: Start Date</option>
            <option value="health">Sort: Health</option>
            <option value="phase">Sort: Phase</option>
          </select>
          <div style={styles.viewToggle}>
            <button
              onClick={() => setViewMode('grid')}
              style={{ ...styles.viewBtn, ...(viewMode === 'grid' ? styles.viewBtnActive : {}) }}
              title="Grid view"
            >
              <LayoutGrid size={15} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              style={{ ...styles.viewBtn, ...(viewMode === 'list' ? styles.viewBtnActive : {}) }}
              title="List view"
            >
              <List size={15} />
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={styles.empty}>
          <p>No projects match your filters.</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div style={styles.grid}>
          {filtered.map(p => (
            <ProjectCard key={p.id} project={p} onClick={onSelectProject} />
          ))}
        </div>
      ) : (
        <div style={styles.list}>
          {filtered.map(p => (
            <ProjectListItem key={p.id} project={p} onClick={onSelectProject} />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
    flexWrap: 'wrap',
    gap: 8,
  },
  toolbarRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    flexShrink: 0,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: 14,
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  sortSelect: {
    padding: '6px 10px',
    borderRadius: 6,
    border: '1px solid #E5E7EB',
    fontSize: 12,
    color: '#374151',
    background: '#fff',
    cursor: 'pointer',
    flexShrink: 0,
  },
  viewToggle: {
    display: 'flex',
    border: '1px solid #E5E7EB',
    borderRadius: 6,
    overflow: 'hidden',
  },
  viewBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 30,
    border: 'none',
    background: '#fff',
    color: '#9CA3AF',
    cursor: 'pointer',
    transition: 'all 150ms',
  },
  viewBtnActive: {
    background: '#2E7175',
    color: '#fff',
  },
  empty: {
    textAlign: 'center',
    padding: 40,
    color: '#9CA3AF',
    fontSize: 14,
  },
};
