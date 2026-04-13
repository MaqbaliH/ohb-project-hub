// Sample data for OHB Project Hub testing
import { PHASE_DELIVERABLES } from '../utils/constants';

export const sampleProjects = [
  {
    id: 'proj-001',
    name: 'eKYC Refresh',
    code: 'EKYC-2024',
    classification: 'Light',
    currentPhase: 'P3',
    status: 'Active',
    health: 'Green',
    sponsor: 'Mazin Al Hasni',
    businessLead: 'Nawaf Al Balushi',
    technicalLead: 'Mohammed Al Haymoni',
    projectManager: 'Hassan Al Maqbali',
    startDate: '2024-09-01',
    targetEndDate: '2025-06-30',
    baselineEndDate: '2025-06-30',
    description: 'Integration between OHB Core Banking (Temenos Transact) and Royal Oman Police Mala\'a eKYC platform',
    cboApprovalRequired: false,
    createdAt: '2024-08-15T08:00:00Z',
    updatedAt: '2025-04-10T10:30:00Z',
  },
  {
    id: 'proj-002',
    name: 'Digital SOP & Process Library',
    code: 'DSOP-2024',
    classification: 'Full',
    currentPhase: 'P2',
    status: 'Active',
    health: 'Amber',
    sponsor: 'Mazin Al Hasni',
    businessLead: 'Nashwa Al Buali',
    technicalLead: 'Omar Al Mahrooqi',
    projectManager: 'Hassan Al Maqbali',
    startDate: '2024-11-01',
    targetEndDate: '2025-09-30',
    baselineEndDate: '2025-08-31',
    description: 'Procurement and implementation of SOP Repository and Process Management Platform',
    cboApprovalRequired: true,
    createdAt: '2024-10-20T08:00:00Z',
    updatedAt: '2025-04-12T14:00:00Z',
  },
  {
    id: 'proj-003',
    name: 'Unified Helpdesk',
    code: 'UHLP-2025',
    classification: 'Full',
    currentPhase: 'P1',
    status: 'Active',
    health: 'Green',
    sponsor: 'Raid Al Lawati',
    businessLead: 'TBD',
    technicalLead: 'Mohammed Al Ajmi',
    projectManager: 'TBD',
    startDate: '2025-04-01',
    targetEndDate: '2026-03-31',
    baselineEndDate: '2026-03-31',
    description: 'Consolidated SPOC platform with omni-channel intake, CMDB, and cross-department orchestration',
    cboApprovalRequired: true,
    createdAt: '2025-03-15T08:00:00Z',
    updatedAt: '2025-04-01T09:00:00Z',
  },
  {
    id: 'proj-004',
    name: 'Core Banking Upgrade',
    code: 'CORE-2024',
    classification: 'Full',
    currentPhase: 'P4',
    status: 'Active',
    health: 'Red',
    sponsor: 'Raid Al Zadjali',
    businessLead: 'Arif Al Zaabi',
    technicalLead: 'Anand Kumar',
    projectManager: 'Hanaa Al Rashdi',
    startDate: '2024-03-01',
    targetEndDate: '2025-06-30',
    baselineEndDate: '2025-03-31',
    description: 'Temenos Transact upgrade to latest release with regulatory compliance modules',
    cboApprovalRequired: true,
    createdAt: '2024-02-01T08:00:00Z',
    updatedAt: '2025-04-13T11:00:00Z',
  },
];

export const sampleMilestones = [
  // eKYC Refresh milestones
  { id: 'ms-001', projectId: 'proj-001', phase: 'P1', name: 'Demand Management Complete', level: 'L1', plannedDate: '2024-09-10', baselineDate: '2024-09-10', actualDate: '2024-09-10', status: 'Completed', completionPercent: 100, predecessors: [], owner: 'Hassan Al Maqbali' },
  { id: 'ms-002', projectId: 'proj-001', phase: 'P2', name: 'BRD Finalized', level: 'L1', plannedDate: '2024-11-15', baselineDate: '2024-11-15', actualDate: '2024-11-20', status: 'Completed', completionPercent: 100, predecessors: ['ms-001'], owner: 'Nawaf Al Balushi' },
  { id: 'ms-003', projectId: 'proj-001', phase: 'P2', name: 'RTM v2.0 Delivered', level: 'L2', plannedDate: '2025-03-01', baselineDate: '2025-03-01', actualDate: '2025-03-05', status: 'Completed', completionPercent: 100, predecessors: ['ms-002'], owner: 'Hassan Al Maqbali' },
  { id: 'ms-004', projectId: 'proj-001', phase: 'P3', name: 'Solution Design Complete', level: 'L1', plannedDate: '2025-04-30', baselineDate: '2025-04-30', status: 'In Progress', completionPercent: 60, predecessors: ['ms-003'], owner: 'Mohammed Al Haymoni' },
  { id: 'ms-005', projectId: 'proj-001', phase: 'P3', name: 'Mala\'a POC Complete', level: 'L2', plannedDate: '2025-05-15', baselineDate: '2025-05-15', status: 'Not Started', completionPercent: 0, predecessors: ['ms-004'], owner: 'TVS Vendor' },

  // Digital SOP milestones
  { id: 'ms-010', projectId: 'proj-002', phase: 'P1', name: 'Demand Approved', level: 'L1', plannedDate: '2024-11-15', baselineDate: '2024-11-15', actualDate: '2024-11-15', status: 'Completed', completionPercent: 100, predecessors: [], owner: 'Hassan Al Maqbali' },
  { id: 'ms-011', projectId: 'proj-002', phase: 'P2', name: 'Business Case Approved', level: 'L1', plannedDate: '2025-01-15', baselineDate: '2025-01-15', actualDate: '2025-01-20', status: 'Completed', completionPercent: 100, predecessors: ['ms-010'], owner: 'Mazin Al Hasni' },
  { id: 'ms-012', projectId: 'proj-002', phase: 'P2', name: 'Vendor Scoring Complete', level: 'L2', plannedDate: '2025-04-01', baselineDate: '2025-03-15', actualDate: '2025-04-10', status: 'Completed', completionPercent: 100, predecessors: ['ms-011'], owner: 'Hassan Al Maqbali', notes: 'Delayed due to additional vendor evaluation' },
  { id: 'ms-013', projectId: 'proj-002', phase: 'P2', name: 'P2 Phase Gate Complete', level: 'L1', plannedDate: '2025-04-30', baselineDate: '2025-04-15', status: 'In Progress', completionPercent: 40, predecessors: ['ms-012'], owner: 'PMO' },

  // Unified Helpdesk milestones
  { id: 'ms-020', projectId: 'proj-003', phase: 'P1', name: 'Demand Submitted', level: 'L1', plannedDate: '2025-04-10', baselineDate: '2025-04-10', status: 'In Progress', completionPercent: 50, predecessors: [], owner: 'Raid Al Lawati' },
  { id: 'ms-021', projectId: 'proj-003', phase: 'P1', name: 'Classification Complete', level: 'L2', plannedDate: '2025-04-15', baselineDate: '2025-04-15', status: 'Not Started', completionPercent: 0, predecessors: ['ms-020'], owner: 'PMO' },

  // Core Banking milestones
  { id: 'ms-030', projectId: 'proj-004', phase: 'P1', name: 'Project Initiation', level: 'L1', plannedDate: '2024-03-15', baselineDate: '2024-03-15', actualDate: '2024-03-15', status: 'Completed', completionPercent: 100, predecessors: [], owner: 'Hanaa Al Rashdi' },
  { id: 'ms-031', projectId: 'proj-004', phase: 'P2', name: 'Charter Signed', level: 'L1', plannedDate: '2024-05-01', baselineDate: '2024-05-01', actualDate: '2024-05-10', status: 'Completed', completionPercent: 100, predecessors: ['ms-030'], owner: 'Raid Al Zadjali' },
  { id: 'ms-032', projectId: 'proj-004', phase: 'P3', name: 'Architecture Approved', level: 'L1', plannedDate: '2024-07-30', baselineDate: '2024-07-30', actualDate: '2024-08-15', status: 'Completed', completionPercent: 100, predecessors: ['ms-031'], owner: 'Anand Kumar' },
  { id: 'ms-033', projectId: 'proj-004', phase: 'P4', name: 'SIT Complete', level: 'L1', plannedDate: '2024-12-31', baselineDate: '2024-11-30', actualDate: '2025-02-15', status: 'Completed', completionPercent: 100, predecessors: ['ms-032'], owner: 'Anand Kumar', notes: 'Significant delays in integration testing' },
  { id: 'ms-034', projectId: 'proj-004', phase: 'P4', name: 'UAT Complete', level: 'L1', plannedDate: '2025-03-31', baselineDate: '2025-02-28', status: 'Delayed', completionPercent: 35, predecessors: ['ms-033'], owner: 'Arif Al Zaabi', notes: 'Critical delays in test data preparation' },
  { id: 'ms-035', projectId: 'proj-004', phase: 'P4', name: 'Data Migration Cycle 1', level: 'L2', plannedDate: '2025-01-31', baselineDate: '2025-01-15', actualDate: '2025-03-01', status: 'Completed', completionPercent: 100, predecessors: ['ms-032'], owner: 'Anand Kumar' },
  { id: 'ms-036', projectId: 'proj-004', phase: 'P4', name: 'Go-Live Approval', level: 'L1', plannedDate: '2025-05-30', baselineDate: '2025-03-15', status: 'Not Started', completionPercent: 0, predecessors: ['ms-034'], owner: 'Raid Al Zadjali' },
];

function makeId() {
  return 'del-' + Math.random().toString(36).slice(2, 10);
}

function buildDeliverables(phase, classification, completedIndices = []) {
  return PHASE_DELIVERABLES[phase].map((d, i) => ({
    id: makeId(),
    name: d.name,
    required: classification === 'Full' ? d.requiredFull : d.requiredLight,
    completed: completedIndices.includes(i),
    completedDate: completedIndices.includes(i) ? '2025-01-01' : undefined,
    artifactLink: '',
    notes: '',
  }));
}

export const samplePhaseGates = [
  // eKYC P1 approved
  { id: 'pg-001', projectId: 'proj-001', phase: 'P1', deliverables: buildDeliverables('P1', 'Light', [0, 1, 2, 3]), reviewStatus: 'Approved', reviewDate: '2024-09-12', reviewedBy: 'Abeer Al Raisi', enteredAt: '2024-09-01', completedAt: '2024-09-12' },
  // eKYC P2 approved
  { id: 'pg-002', projectId: 'proj-001', phase: 'P2', deliverables: buildDeliverables('P2', 'Light', [0, 1, 2, 3, 6]), reviewStatus: 'Approved', reviewDate: '2024-12-01', reviewedBy: 'Abeer Al Raisi', enteredAt: '2024-09-15', completedAt: '2024-12-01' },
  // eKYC P3 in progress
  { id: 'pg-003', projectId: 'proj-001', phase: 'P3', deliverables: buildDeliverables('P3', 'Light', [3]), reviewStatus: 'Pending', enteredAt: '2024-12-05' },

  // SOP P1 approved
  { id: 'pg-010', projectId: 'proj-002', phase: 'P1', deliverables: buildDeliverables('P1', 'Full', [0, 1, 2, 3]), reviewStatus: 'Approved', reviewDate: '2024-11-20', reviewedBy: 'PMO', enteredAt: '2024-11-01', completedAt: '2024-11-20' },
  // SOP P2 in progress
  { id: 'pg-011', projectId: 'proj-002', phase: 'P2', deliverables: buildDeliverables('P2', 'Full', [0, 1]), reviewStatus: 'Pending', enteredAt: '2024-11-21' },

  // Helpdesk P1 in progress
  { id: 'pg-020', projectId: 'proj-003', phase: 'P1', deliverables: buildDeliverables('P1', 'Full', [0]), reviewStatus: 'Pending', enteredAt: '2025-04-01' },

  // Core Banking P1-P3 approved, P4 in progress
  { id: 'pg-030', projectId: 'proj-004', phase: 'P1', deliverables: buildDeliverables('P1', 'Full', [0, 1, 2, 3]), reviewStatus: 'Approved', reviewDate: '2024-03-20', reviewedBy: 'PMO', enteredAt: '2024-03-01', completedAt: '2024-03-20' },
  { id: 'pg-031', projectId: 'proj-004', phase: 'P2', deliverables: buildDeliverables('P2', 'Full', [0, 1, 2, 3, 4, 5, 6]), reviewStatus: 'Approved', reviewDate: '2024-05-15', reviewedBy: 'PMO', enteredAt: '2024-03-21', completedAt: '2024-05-15' },
  { id: 'pg-032', projectId: 'proj-004', phase: 'P3', deliverables: buildDeliverables('P3', 'Full', [0, 1, 2, 3, 4, 5]), reviewStatus: 'Approved', reviewDate: '2024-08-20', reviewedBy: 'PMO', enteredAt: '2024-05-16', completedAt: '2024-08-20' },
  { id: 'pg-033', projectId: 'proj-004', phase: 'P4', deliverables: buildDeliverables('P4', 'Full', [0, 5]), reviewStatus: 'Pending', enteredAt: '2024-08-21' },
];

// ---- RAID Items (from eKYC RAID register) ----
export const sampleRaidItems = [
  {
    id: 'raid-001',
    projectId: 'proj-001',
    category: 'Issue',
    description: 'SIT started 9 April — 1 day later than planned (8 April)',
    impact: '1-day schedule variance on record. May cascade if SIT takes longer than planned.',
    owner: 'Hassan / TVS',
    priority: 'Medium',
    status: 'Closed',
    closedDate: '2025-04-10',
    notes: 'Addressed to TVS, TVS confirmed it will not affect UAT closure plan',
    createdAt: '2025-04-09T08:00:00Z',
    updatedAt: '2025-04-10T10:00:00Z',
  },
  {
    id: 'raid-002',
    projectId: 'proj-001',
    category: 'Risk',
    description: 'Mala\'a staging access and credentials delayed',
    impact: 'Integration testing phase blocked. Go-live date at risk if Mala\'a onboarding takes longer than expected.',
    owner: 'Hassan / Mala\'a Team',
    priority: 'High',
    status: 'Closed',
    closedDate: '2025-04-12',
    notes: 'TT created to Mala\'a. Credentials provided',
    createdAt: '2025-04-01T08:00:00Z',
    updatedAt: '2025-04-12T10:00:00Z',
  },
  {
    id: 'raid-003',
    projectId: 'proj-001',
    category: 'Risk',
    description: 'Mala\'a API instability or unplanned changes during integration testing. Mala\'a is an external ROP government platform — outside OHB\'s control.',
    impact: 'Test execution interrupted. Middleware rework required if API contracts change.',
    owner: 'Mala\'a',
    priority: 'Medium',
    status: 'Open',
    notes: '',
    createdAt: '2025-04-01T08:00:00Z',
    updatedAt: '2025-04-01T08:00:00Z',
  },
  {
    id: 'raid-004',
    projectId: 'proj-001',
    category: 'Assumption',
    description: 'Mala\'a Production API is whitelisted before UAT starts',
    impact: 'If the API is not whitelisted, OHB will fail to reach Mala\'a server',
    owner: 'OHB',
    priority: 'High',
    status: 'Open',
    notes: 'Mala\'a production IP will be shared once UAT is ready to start with them after closing TVS UAT round',
    createdAt: '2025-04-05T08:00:00Z',
    updatedAt: '2025-04-05T08:00:00Z',
  },
  // Core Banking RAID items
  {
    id: 'raid-010',
    projectId: 'proj-004',
    category: 'Risk',
    description: 'Test data preparation for UAT significantly behind schedule',
    impact: 'UAT timeline extended by 4+ weeks. Go-live date at serious risk.',
    owner: 'Arif Al Zaabi',
    priority: 'High',
    status: 'Open',
    notes: 'Escalated to sponsor. Additional resources requested.',
    createdAt: '2025-03-01T08:00:00Z',
    updatedAt: '2025-04-01T08:00:00Z',
  },
  {
    id: 'raid-011',
    projectId: 'proj-004',
    category: 'Issue',
    description: 'Integration test failures in payment module due to API version mismatch',
    impact: 'SIT delayed by 6 weeks. Required middleware hotfix deployment.',
    owner: 'Anand Kumar',
    priority: 'High',
    status: 'Closed',
    closedDate: '2025-02-15',
    notes: 'Hotfix deployed. Regression tests passed.',
    createdAt: '2025-01-10T08:00:00Z',
    updatedAt: '2025-02-15T08:00:00Z',
  },
  {
    id: 'raid-012',
    projectId: 'proj-004',
    category: 'Dependency',
    description: 'Temenos patch R23.03 required before data migration can proceed',
    impact: 'Data migration blocked until vendor delivers patch.',
    owner: 'Anand Kumar',
    priority: 'High',
    status: 'Closed',
    closedDate: '2025-01-20',
    notes: 'Patch received and applied successfully.',
    createdAt: '2024-12-01T08:00:00Z',
    updatedAt: '2025-01-20T08:00:00Z',
  },
  {
    id: 'raid-013',
    projectId: 'proj-004',
    category: 'Assumption',
    description: 'CBO regulatory freeze will not impact go-live window',
    impact: 'If CBO announces a freeze, go-live must be postponed to next available window.',
    owner: 'Raid Al Zadjali',
    priority: 'Medium',
    status: 'Open',
    notes: 'Monitoring CBO announcements weekly.',
    createdAt: '2025-02-01T08:00:00Z',
    updatedAt: '2025-04-01T08:00:00Z',
  },
];

export function loadSampleData() {
  return {
    projects: sampleProjects,
    milestones: sampleMilestones,
    phaseGates: samplePhaseGates,
    raidItems: sampleRaidItems,
  };
}
