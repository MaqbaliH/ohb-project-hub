import { useState, useMemo } from 'react';
import { Plus, Edit3, Trash2, CheckCircle, RotateCcw, AlertTriangle, ShieldAlert, HelpCircle, Link2, Search } from 'lucide-react';
import Badge from '../common/Badge';
import RaidItemModal from './RaidItemModal';
import { RAID_CATEGORIES } from '../../utils/constants';

const CATEGORY_ICONS = {
  Risk: ShieldAlert,
  Assumption: HelpCircle,
  Issue: AlertTriangle,
  Dependency: Link2,
};

const CATEGORY_COLORS = {
  Risk: 'Red',
  Assumption: 'gold',
  Issue: 'Amber',
  Dependency: 'teal',
};

const PRIORITY_VARIANT = {
  High: 'Red',
  Medium: 'Amber',
  Low: 'gray',
};

export default function RaidRegister({ projectId, raidItems, onAdd, onUpdate, onDelete, onClose, onReopen }) {
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const items = useMemo(() => {
    let list = raidItems.filter(r => r.projectId === projectId);
    if (filterCategory) list = list.filter(r => r.category === filterCategory);
    if (filterStatus) list = list.filter(r => r.status === filterStatus);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(r =>
        r.description.toLowerCase().includes(q) ||
        r.owner.toLowerCase().includes(q) ||
        r.notes?.toLowerCase().includes(q)
      );
    }
    return list.sort((a, b) => {
      // Open first, then by priority
      if (a.status !== b.status) return a.status === 'Open' ? -1 : 1;
      const pOrder = { High: 0, Medium: 1, Low: 2 };
      return (pOrder[a.priority] ?? 3) - (pOrder[b.priority] ?? 3);
    });
  }, [raidItems, projectId, filterCategory, filterStatus, search]);

  // Category counts
  const allForProject = raidItems.filter(r => r.projectId === projectId);
  const openCount = allForProject.filter(r => r.status === 'Open').length;
  const closedCount = allForProject.filter(r => r.status === 'Closed').length;
  const categoryCounts = {};
  RAID_CATEGORIES.forEach(c => {
    categoryCounts[c] = allForProject.filter(r => r.category === c && r.status === 'Open').length;
  });

  const handleSave = (formData) => {
    if (editItem) {
      onUpdate(editItem.id, formData);
    } else {
      onAdd(formData);
    }
    setEditItem(null);
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setModalOpen(true);
  };

  const handleNew = () => {
    setEditItem(null);
    setModalOpen(true);
  };

  return (
    <div>
      {/* Summary cards */}
      <div style={styles.summaryRow}>
        {RAID_CATEGORIES.map(cat => {
          const Icon = CATEGORY_ICONS[cat];
          const count = categoryCounts[cat];
          return (
            <div
              key={cat}
              style={{
                ...styles.summaryCard,
                borderLeft: `3px solid ${count > 0 ? (cat === 'Risk' || cat === 'Issue' ? '#EF4444' : '#F59E0B') : '#E5E7EB'}`,
                cursor: 'pointer',
                background: filterCategory === cat ? '#F9FAFB' : '#fff',
              }}
              onClick={() => setFilterCategory(filterCategory === cat ? '' : cat)}
            >
              <Icon size={16} color={count > 0 ? '#374151' : '#9CA3AF'} />
              <div>
                <span style={styles.summaryValue}>{count}</span>
                <span style={styles.summaryLabel}>Open {cat}s</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Toolbar */}
      <div style={styles.toolbar}>
        <div style={styles.searchWrap}>
          <Search size={14} color="#9CA3AF" style={{ position: 'absolute', left: 10, top: 8 }} />
          <input
            type="text"
            placeholder="Search RAID items..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={styles.searchInput}
          />
        </div>
        <div style={styles.filterTabs}>
          <button
            onClick={() => setFilterStatus('')}
            style={{ ...styles.filterTab, ...(filterStatus === '' ? styles.filterTabActive : {}) }}
          >
            All ({allForProject.length})
          </button>
          <button
            onClick={() => setFilterStatus('Open')}
            style={{ ...styles.filterTab, ...(filterStatus === 'Open' ? styles.filterTabActive : {}) }}
          >
            Open ({openCount})
          </button>
          <button
            onClick={() => setFilterStatus('Closed')}
            style={{ ...styles.filterTab, ...(filterStatus === 'Closed' ? styles.filterTabActive : {}) }}
          >
            Closed ({closedCount})
          </button>
        </div>
        <button onClick={handleNew} style={styles.addBtn}>
          <Plus size={14} /> Add Item
        </button>
      </div>

      {/* Table */}
      {items.length === 0 ? (
        <div style={styles.empty}>
          <AlertTriangle size={32} color="#D1D5DB" />
          <p style={{ margin: '8px 0 0', fontSize: 13, color: '#9CA3AF' }}>
            {allForProject.length === 0
              ? 'No RAID items yet. Click "Add Item" to create one.'
              : 'No items match your filter.'}
          </p>
        </div>
      ) : (
        <div style={styles.table}>
          {/* Header */}
          <div style={styles.tableHeader}>
            <span style={{ width: 28 }}>#</span>
            <span style={{ width: 100 }}>Category</span>
            <span style={{ flex: 1 }}>Description</span>
            <span style={{ width: 80 }}>Priority</span>
            <span style={{ width: 120 }}>Owner</span>
            <span style={{ width: 70 }}>Status</span>
            <span style={{ width: 100 }}>Actions</span>
          </div>

          {/* Rows */}
          {items.map((item, i) => {
            const CatIcon = CATEGORY_ICONS[item.category];
            return (
              <div key={item.id} style={{ ...styles.tableRow, opacity: item.status === 'Closed' ? 0.6 : 1 }}>
                <span style={{ width: 28, fontSize: 11, color: '#9CA3AF' }}>{i + 1}</span>
                <span style={{ width: 100 }}>
                  <Badge variant={CATEGORY_COLORS[item.category]} size="xs">
                    <CatIcon size={10} style={{ marginRight: 2 }} />
                    {item.category}
                  </Badge>
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={styles.descText}>{item.description}</p>
                  {item.impact && <p style={styles.impactText}>{item.impact}</p>}
                  {item.notes && <p style={styles.notesText}>{item.notes}</p>}
                </div>
                <span style={{ width: 80 }}>
                  <Badge variant={PRIORITY_VARIANT[item.priority]} size="xs">{item.priority}</Badge>
                </span>
                <span style={{ width: 120, fontSize: 12, color: '#374151' }}>{item.owner}</span>
                <span style={{ width: 70 }}>
                  <Badge variant={item.status === 'Open' ? 'Amber' : 'Green'} size="xs">{item.status}</Badge>
                </span>
                <div style={{ width: 100, display: 'flex', gap: 4 }}>
                  <button onClick={() => handleEdit(item)} style={styles.iconBtn} title="Edit">
                    <Edit3 size={13} />
                  </button>
                  {item.status === 'Open' ? (
                    <button onClick={() => onClose(item.id)} style={{ ...styles.iconBtn, color: '#10B981' }} title="Close">
                      <CheckCircle size={13} />
                    </button>
                  ) : (
                    <button onClick={() => onReopen(item.id)} style={{ ...styles.iconBtn, color: '#F59E0B' }} title="Reopen">
                      <RotateCcw size={13} />
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (window.confirm('Delete this RAID item?')) onDelete(item.id);
                    }}
                    style={{ ...styles.iconBtn, color: '#EF4444' }}
                    title="Delete"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <RaidItemModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditItem(null); }}
        onSave={handleSave}
        editItem={editItem}
        projectId={projectId}
      />
    </div>
  );
}

const styles = {
  summaryRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 10,
    marginBottom: 16,
  },
  summaryCard: {
    background: '#fff',
    borderRadius: 8,
    border: '1px solid #E5E7EB',
    padding: '12px 14px',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    transition: 'background 100ms',
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: 700,
    color: '#111827',
    display: 'block',
    lineHeight: 1,
  },
  summaryLabel: {
    fontSize: 11,
    color: '#6B7280',
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  searchWrap: {
    position: 'relative',
    flex: '1 1 200px',
    maxWidth: 260,
  },
  searchInput: {
    width: '100%',
    padding: '7px 10px 7px 30px',
    borderRadius: 6,
    border: '1px solid #E5E7EB',
    fontSize: 13,
    outline: 'none',
    fontFamily: 'inherit',
  },
  filterTabs: {
    display: 'flex',
    gap: 0,
    border: '1px solid #E5E7EB',
    borderRadius: 6,
    overflow: 'hidden',
  },
  filterTab: {
    padding: '6px 12px',
    border: 'none',
    background: '#fff',
    fontSize: 12,
    color: '#6B7280',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontWeight: 500,
    borderRight: '1px solid #E5E7EB',
  },
  filterTabActive: {
    background: '#2E7175',
    color: '#fff',
  },
  addBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    padding: '7px 14px',
    borderRadius: 6,
    border: 'none',
    background: '#2E7175',
    color: '#fff',
    fontSize: 12,
    fontWeight: 500,
    cursor: 'pointer',
    marginLeft: 'auto',
    fontFamily: 'inherit',
  },
  empty: {
    textAlign: 'center',
    padding: 48,
    background: '#fff',
    borderRadius: 8,
    border: '1px solid #E5E7EB',
  },
  table: {
    background: '#fff',
    borderRadius: 8,
    border: '1px solid #E5E7EB',
    overflow: 'hidden',
  },
  tableHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '8px 14px',
    background: '#F9FAFB',
    borderBottom: '1px solid #E5E7EB',
    fontSize: 11,
    fontWeight: 600,
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: '0.3px',
  },
  tableRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
    padding: '10px 14px',
    borderBottom: '1px solid #F3F4F6',
    transition: 'background 100ms',
  },
  descText: {
    fontSize: 13,
    color: '#111827',
    margin: 0,
    lineHeight: 1.4,
  },
  impactText: {
    fontSize: 12,
    color: '#DC2626',
    margin: '3px 0 0',
    lineHeight: 1.3,
    fontStyle: 'italic',
  },
  notesText: {
    fontSize: 11,
    color: '#6B7280',
    margin: '3px 0 0',
    lineHeight: 1.3,
  },
  iconBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 26,
    height: 26,
    borderRadius: 4,
    border: '1px solid #E5E7EB',
    background: '#fff',
    color: '#6B7280',
    cursor: 'pointer',
  },
};
