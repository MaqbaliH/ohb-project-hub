import { useState } from 'react';
import Modal from '../common/Modal';
import { PHASES, PHASE_LABELS, CLASSIFICATIONS, PROJECT_STATUSES } from '../../utils/constants';

const EMPTY = {
  name: '', code: '', classification: 'Full', currentPhase: 'P1', status: 'Active',
  sponsor: '', businessLead: '', technicalLead: '', projectManager: '',
  startDate: '', targetEndDate: '', baselineEndDate: '',
  description: '', cboApprovalRequired: false,
};

export default function AddProjectModal({ open, onClose, onSave, editProject }) {
  const [form, setForm] = useState(editProject || EMPTY);
  const isEdit = !!editProject;

  const set = (field) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm(prev => ({ ...prev, [field]: val }));
  };

  const handleSave = () => {
    if (!form.name || !form.code) return;
    onSave(form);
    onClose();
  };

  const inputStyle = {
    width: '100%',
    padding: '7px 10px',
    borderRadius: 6,
    border: '1px solid #E5E7EB',
    fontSize: 13,
    outline: 'none',
  };
  const labelStyle = { display: 'block', fontSize: 12, fontWeight: 500, color: '#374151', marginBottom: 4 };
  const fieldStyle = { marginBottom: 12 };

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? 'Edit Project' : 'New Project'} width={620}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Project Name *</label>
          <input style={inputStyle} value={form.name} onChange={set('name')} placeholder="e.g. eKYC Refresh" />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Code *</label>
          <input style={inputStyle} value={form.code} onChange={set('code')} placeholder="e.g. EKYC-2024" />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Classification</label>
          <select style={inputStyle} value={form.classification} onChange={set('classification')}>
            {CLASSIFICATIONS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Current Phase</label>
          <select style={inputStyle} value={form.currentPhase} onChange={set('currentPhase')}>
            {PHASES.map(p => <option key={p} value={p}>{p} — {PHASE_LABELS[p]}</option>)}
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Status</label>
          <select style={inputStyle} value={form.status} onChange={set('status')}>
            {PROJECT_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Sponsor</label>
          <input style={inputStyle} value={form.sponsor} onChange={set('sponsor')} />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Business Lead</label>
          <input style={inputStyle} value={form.businessLead} onChange={set('businessLead')} />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Technical Lead</label>
          <input style={inputStyle} value={form.technicalLead} onChange={set('technicalLead')} />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Project Manager</label>
          <input style={inputStyle} value={form.projectManager} onChange={set('projectManager')} />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Start Date</label>
          <input type="date" style={inputStyle} value={form.startDate} onChange={set('startDate')} />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Target End Date</label>
          <input type="date" style={inputStyle} value={form.targetEndDate} onChange={set('targetEndDate')} />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Baseline End Date</label>
          <input type="date" style={inputStyle} value={form.baselineEndDate} onChange={set('baselineEndDate')} />
        </div>
        <div style={{ ...fieldStyle, gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Description</label>
          <textarea
            style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }}
            value={form.description}
            onChange={set('description')}
          />
        </div>
        <div style={{ ...fieldStyle, gridColumn: '1 / -1' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, cursor: 'pointer' }}>
            <input type="checkbox" checked={form.cboApprovalRequired} onChange={set('cboApprovalRequired')} />
            CBO Approval Required
          </label>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
        <button onClick={onClose} style={styles.cancelBtn}>Cancel</button>
        <button onClick={handleSave} style={styles.saveBtn}>{isEdit ? 'Save Changes' : 'Create Project'}</button>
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
  },
};
