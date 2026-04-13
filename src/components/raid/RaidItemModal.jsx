import { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import { RAID_CATEGORIES, RAID_PRIORITIES, RAID_STATUSES } from '../../utils/constants';

const EMPTY = {
  category: 'Risk',
  description: '',
  impact: '',
  owner: '',
  priority: 'Medium',
  status: 'Open',
  closedDate: '',
  notes: '',
};

export default function RaidItemModal({ open, onClose, onSave, editItem, projectId }) {
  const [form, setForm] = useState(EMPTY);
  const isEdit = !!editItem;

  useEffect(() => {
    if (editItem) {
      setForm({ ...EMPTY, ...editItem });
    } else {
      setForm(EMPTY);
    }
  }, [editItem, open]);

  const set = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSave = () => {
    if (!form.description.trim()) return;
    onSave({
      ...form,
      projectId: projectId,
      closedDate: form.status === 'Closed' ? (form.closedDate || new Date().toISOString().slice(0, 10)) : undefined,
    });
    onClose();
  };

  const inputStyle = {
    width: '100%',
    padding: '7px 10px',
    borderRadius: 6,
    border: '1px solid #E5E7EB',
    fontSize: 13,
    outline: 'none',
    fontFamily: 'inherit',
  };
  const labelStyle = { display: 'block', fontSize: 12, fontWeight: 500, color: '#374151', marginBottom: 4 };
  const fieldStyle = { marginBottom: 12 };

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? 'Edit RAID Item' : 'New RAID Item'} width={580}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Category *</label>
          <select style={inputStyle} value={form.category} onChange={set('category')}>
            {RAID_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Priority *</label>
          <select style={inputStyle} value={form.priority} onChange={set('priority')}>
            {RAID_PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div style={{ ...fieldStyle, gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Description *</label>
          <textarea
            style={{ ...inputStyle, minHeight: 70, resize: 'vertical' }}
            value={form.description}
            onChange={set('description')}
            placeholder="Describe the risk, assumption, issue, or dependency..."
          />
        </div>
        <div style={{ ...fieldStyle, gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Impact</label>
          <textarea
            style={{ ...inputStyle, minHeight: 50, resize: 'vertical' }}
            value={form.impact}
            onChange={set('impact')}
            placeholder="What is the potential impact?"
          />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Owner</label>
          <input style={inputStyle} value={form.owner} onChange={set('owner')} placeholder="e.g. Hassan / TVS" />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Status</label>
          <select style={inputStyle} value={form.status} onChange={set('status')}>
            {RAID_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        {form.status === 'Closed' && (
          <div style={fieldStyle}>
            <label style={labelStyle}>Closed Date</label>
            <input type="date" style={inputStyle} value={form.closedDate || ''} onChange={set('closedDate')} />
          </div>
        )}
        <div style={{ ...fieldStyle, gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Notes</label>
          <textarea
            style={{ ...inputStyle, minHeight: 50, resize: 'vertical' }}
            value={form.notes}
            onChange={set('notes')}
            placeholder="Additional context, resolution notes..."
          />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
        <button onClick={onClose} style={styles.cancelBtn}>Cancel</button>
        <button onClick={handleSave} style={styles.saveBtn}>{isEdit ? 'Save Changes' : 'Add Item'}</button>
      </div>
    </Modal>
  );
}

const styles = {
  cancelBtn: {
    padding: '7px 16px',
    borderRadius: 6,
    border: '1px solid #E5E7EB',
    background: '#fff',
    color: '#374151',
    fontSize: 13,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  saveBtn: {
    padding: '7px 16px',
    borderRadius: 6,
    border: 'none',
    background: '#2E7175',
    color: '#fff',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
};
