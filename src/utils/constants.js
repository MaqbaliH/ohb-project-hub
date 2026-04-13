// Phase definitions
export const PHASES = ['P1', 'P2', 'P3', 'P4', 'P5'];

export const PHASE_LABELS = {
  P1: 'Initiate',
  P2: 'Plan & Define',
  P3: 'Design',
  P4: 'Execute',
  P5: 'Close',
};

// Phase duration caps in working days
export const PHASE_DURATION_CAPS = {
  Full: { P1: 10, P2: 30, P3: 40, P4: 60, P5: 20 },
  Light: { P1: 5, P2: 15, P3: 20, P4: 30, P5: 10 },
};

export const PHASE_BUFFER_DAYS = 5;
export const GATE_REVIEW_DAYS = 2;

// OHB Public Holidays 2026
export const OHB_HOLIDAYS = [
  { date: '2026-03-19', name: 'Eid Al Fitr Day 1' },
  { date: '2026-03-20', name: 'Eid Al Fitr Day 2' },
  { date: '2026-03-21', name: 'Eid Al Fitr Day 3' },
  { date: '2026-03-22', name: 'Eid Al Fitr Day 4' },
  { date: '2026-03-23', name: 'Eid Al Fitr Day 5' },
  { date: '2026-06-18', name: 'New Hijri Year' },
  { date: '2026-07-18', name: 'Oman Renaissance Day' },
  { date: '2026-11-18', name: 'Oman National Day' },
  { date: '2026-11-19', name: 'Oman National Day Holiday' },
];

// Phase Deliverables per classification
export const PHASE_DELIVERABLES = {
  P1: [
    { name: 'Demand Request Form', requiredFull: true, requiredLight: true },
    { name: 'Project Classification', requiredFull: true, requiredLight: true },
    { name: 'High-Level Roadmap', requiredFull: true, requiredLight: true },
    { name: 'CBO Approval Request (if req.)', requiredFull: true, requiredLight: true },
  ],
  P2: [
    { name: 'Business Case', requiredFull: true, requiredLight: true },
    { name: 'Project Charter', requiredFull: true, requiredLight: true },
    { name: 'Project Schedule', requiredFull: true, requiredLight: true },
    { name: 'BRD/FSD', requiredFull: true, requiredLight: true },
    { name: 'Security Assessment', requiredFull: true, requiredLight: false },
    { name: 'Change Management Plan', requiredFull: true, requiredLight: false },
    { name: 'RFI/RFP/RFQ (if vendor)', requiredFull: true, requiredLight: true },
  ],
  P3: [
    { name: 'Solution Design Document', requiredFull: true, requiredLight: true },
    { name: 'Architecture Review', requiredFull: true, requiredLight: false },
    { name: 'Test Strategy & Plan', requiredFull: true, requiredLight: true },
    { name: 'Vendor Scoring (if applicable)', requiredFull: true, requiredLight: true },
    { name: 'Contracts Signed', requiredFull: true, requiredLight: true },
    { name: 'CBO Approval (if required)', requiredFull: true, requiredLight: true },
  ],
  P4: [
    { name: 'SIT Completion Report', requiredFull: true, requiredLight: true },
    { name: 'UAT Completion Report', requiredFull: true, requiredLight: true },
    { name: 'User Training Sign-off', requiredFull: true, requiredLight: false },
    { name: 'Service Design Pack', requiredFull: true, requiredLight: false },
    { name: 'DR Test Report (critical)', requiredFull: true, requiredLight: false },
    { name: 'Data Migration Cycles', requiredFull: true, requiredLight: false },
    { name: 'Go-Live Approval', requiredFull: true, requiredLight: true },
  ],
  P5: [
    { name: 'Warranty/Hypercare Complete', requiredFull: true, requiredLight: true },
    { name: 'Knowledge Documentation', requiredFull: true, requiredLight: true },
    { name: 'Lessons Learned', requiredFull: true, requiredLight: false },
    { name: 'Project Closure Report', requiredFull: true, requiredLight: true },
    { name: 'Benefits Review', requiredFull: true, requiredLight: false },
  ],
};

// RAID
export const RAID_CATEGORIES = ['Risk', 'Assumption', 'Issue', 'Dependency'];
export const RAID_PRIORITIES = ['High', 'Medium', 'Low'];
export const RAID_STATUSES = ['Open', 'Closed'];

// localStorage keys
export const STORAGE_KEYS = {
  PROJECTS: 'ohb_hub_projects',
  MILESTONES: 'ohb_hub_milestones',
  PHASE_GATES: 'ohb_hub_phase_gates',
  RAID_ITEMS: 'ohb_hub_raid_items',
  SETTINGS: 'ohb_hub_settings',
};

// Status options
export const PROJECT_STATUSES = ['Active', 'On Hold', 'Completed', 'Cancelled'];
export const CLASSIFICATIONS = ['Full', 'Light'];
export const HEALTH_OPTIONS = ['Green', 'Amber', 'Red'];
export const MILESTONE_STATUSES = ['Not Started', 'In Progress', 'Completed', 'Delayed'];
export const REVIEW_STATUSES = ['Pending', 'In Review', 'Approved', 'Rejected'];
