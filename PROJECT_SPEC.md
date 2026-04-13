# OHB Project Hub — Technical Specification

> **Project**: PPM Replacement for Oman Housing Bank
> **Version**: 1.0 MVP
> **Owner**: Hassan Al Maqbali, Agile Project Manager
> **Tech Stack**: React + Vite + localStorage

---

## 1. Overview

OHB Project Hub is a Project Portfolio Management (PPM) tool designed to replace Microsoft Project Online. It implements OHB's governance framework natively, including the 5-phase project lifecycle, Full/Light classification, and RAID management.

### Target Users
- PMO team (3-5 people) — full access, governance oversight
- Project Managers (10-15 people) — project-level access

### Key Differentiators from Generic Tools
- **Native P1-P5 phase gate structure** with per-phase deliverable checklists
- **Full vs Light project classification** with different working day caps
- **Sun-Thu working week** (Oman standard, Fri-Sat weekend)
- **OHB public holidays** pre-configured
- **Auto-calculated RAG status** based on baseline variance

---

## 2. MVP Scope (3 Modules)

### Module 1: Portfolio Dashboard
- Grid/list view of all projects
- RAG status indicators (auto-calculated)
- Filter by: phase, classification, sponsor, health
- Sort by: name, start date, health, phase
- Quick stats: total projects, by phase, by health
- Click to drill into project detail

### Module 2: Project Schedule (Gantt)
- Timeline view with milestones
- Phase blocks (P1-P5) as swimlanes
- Baseline vs actual date tracking
- Working day calculator (Sun-Thu, excludes holidays)
- Dependency lines between milestones
- Editable inline (click to edit dates)

### Module 3: Phase Gate Management
- Visual phase progress indicator (P1→P2→P3→P4→P5)
- Per-phase deliverable checklist (different for Full vs Light)
- Completion percentage per phase
- Gate review request button
- Phase transition history log

---

## 3. Data Models

### Project
```typescript
interface Project {
  id: string;
  name: string;
  code: string;                    // e.g., "EKYC-001"
  classification: 'Full' | 'Light';
  currentPhase: 'P1' | 'P2' | 'P3' | 'P4' | 'P5';
  status: 'Active' | 'On Hold' | 'Completed' | 'Cancelled';
  health: 'Green' | 'Amber' | 'Red';  // Auto-calculated
  
  // Stakeholders
  sponsor: string;
  businessLead: string;
  technicalLead: string;
  projectManager: string;
  
  // Dates
  startDate: string;              // ISO date
  targetEndDate: string;
  baselineEndDate: string;        // Original approved end date
  actualEndDate?: string;
  
  // Metadata
  description: string;
  cboApprovalRequired: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### Milestone
```typescript
interface Milestone {
  id: string;
  projectId: string;
  phase: 'P1' | 'P2' | 'P3' | 'P4' | 'P5';
  name: string;
  level: 'L1' | 'L2';             // L1 = phase milestone, L2 = deliverable
  
  // Dates
  plannedDate: string;
  baselineDate: string;
  actualDate?: string;
  
  // Status
  status: 'Not Started' | 'In Progress' | 'Completed' | 'Delayed';
  completionPercent: number;
  
  // Dependencies
  predecessors: string[];         // Milestone IDs
  
  // Ownership
  owner: string;
  notes?: string;
}
```

### PhaseGate
```typescript
interface PhaseGate {
  id: string;
  projectId: string;
  phase: 'P1' | 'P2' | 'P3' | 'P4' | 'P5';
  
  // Checklist items (different per phase and classification)
  deliverables: Deliverable[];
  
  // Gate review
  reviewStatus: 'Pending' | 'In Review' | 'Approved' | 'Rejected';
  reviewDate?: string;
  reviewedBy?: string;
  reviewNotes?: string;
  
  // Timestamps
  enteredAt: string;
  completedAt?: string;
}

interface Deliverable {
  id: string;
  name: string;
  required: boolean;              // Some optional for Light projects
  completed: boolean;
  completedDate?: string;
  artifactLink?: string;          // URL to document
  notes?: string;
}
```

### RAID Item (for future module)
```typescript
interface RAIDItem {
  id: string;
  projectId: string;
  type: 'Risk' | 'Assumption' | 'Issue' | 'Dependency';
  description: string;
  impact: 'Low' | 'Medium' | 'High';
  likelihood?: 'Low' | 'Medium' | 'High';  // For risks
  status: 'Open' | 'Mitigating' | 'Closed';
  owner: string;
  dueDate?: string;
  responseStrategy?: string;
  createdAt: string;
  updatedAt: string;
}
```

---

## 4. Phase Deliverables (OHB Standard)

### P1 - Initiate
| Deliverable | Full | Light |
|-------------|------|-------|
| Demand Request Form | ✓ | ✓ |
| Project Classification | ✓ | ✓ |
| High-Level Roadmap | ✓ | ✓ |
| CBO Approval Request (if req.) | ✓ | ✓ |

### P2 - Plan & Define
| Deliverable | Full | Light |
|-------------|------|-------|
| Business Case | ✓ | ✓ |
| Project Charter | ✓ | ✓ |
| Project Schedule | ✓ | ✓ |
| BRD/FSD | ✓ | ✓ |
| Security Assessment | ✓ | Optional |
| Change Management Plan | ✓ | Optional |
| RFI/RFP/RFQ (if vendor) | ✓ | ✓ |

### P3 - Design
| Deliverable | Full | Light |
|-------------|------|-------|
| Solution Design Document | ✓ | ✓ |
| Architecture Review | ✓ | Optional |
| Test Strategy & Plan | ✓ | ✓ |
| Vendor Scoring (if applicable) | ✓ | ✓ |
| Contracts Signed | ✓ | ✓ |
| CBO Approval (if required) | ✓ | ✓ |

### P4 - Execute
| Deliverable | Full | Light |
|-------------|------|-------|
| SIT Completion Report | ✓ | ✓ |
| UAT Completion Report | ✓ | ✓ |
| User Training Sign-off | ✓ | Optional |
| Service Design Pack | ✓ | Optional |
| DR Test Report (critical) | ✓ | Optional |
| Data Migration Cycles | ✓ | Optional |
| Go-Live Approval | ✓ | ✓ |

### P5 - Close
| Deliverable | Full | Light |
|-------------|------|-------|
| Warranty/Hypercare Complete | ✓ | ✓ |
| Knowledge Documentation | ✓ | ✓ |
| Lessons Learned | ✓ | Optional |
| Project Closure Report | ✓ | ✓ |
| Benefits Review | ✓ | Optional |

---

## 5. Working Day Configuration

### OHB Calendar
- **Working days**: Sunday, Monday, Tuesday, Wednesday, Thursday
- **Weekend**: Friday, Saturday
- **Excel WORKDAY.INTL code**: "0000110"

### Default Public Holidays (2026)
```javascript
const OHB_HOLIDAYS_2026 = [
  { date: '2026-03-19', name: 'Eid Al Fitr Day 1' },
  { date: '2026-03-20', name: 'Eid Al Fitr Day 2' },
  { date: '2026-03-21', name: 'Eid Al Fitr Day 3' },
  { date: '2026-03-22', name: 'Eid Al Fitr Day 4' },
  { date: '2026-03-23', name: 'Eid Al Fitr Day 5' },
  { date: '2026-06-18', name: 'New Hijri Year' },
  // Add more as needed
];
```

### Phase Duration Caps (Working Days)
| Phase | Full Project | Light Project |
|-------|--------------|---------------|
| P1 Initiate | 10 WD | 5 WD |
| P2 Plan & Define | 30 WD | 15 WD |
| P3 Design | 40 WD | 20 WD |
| P4 Execute | 60 WD | 30 WD |
| P5 Close | 20 WD | 10 WD |
| **Buffer per phase** | 5 WD | 5 WD |
| **Phase Gate Review** | 2 WD | 2 WD |

---

## 6. RAG Health Calculation

Auto-calculated based on schedule variance:

```javascript
function calculateHealth(project, milestones) {
  const today = new Date();
  const baselineEnd = new Date(project.baselineEndDate);
  const targetEnd = new Date(project.targetEndDate);
  
  // Calculate variance in working days
  const varianceDays = workingDaysBetween(baselineEnd, targetEnd);
  const totalDuration = workingDaysBetween(project.startDate, baselineEnd);
  const variancePercent = (varianceDays / totalDuration) * 100;
  
  // Check for any critical milestones delayed
  const criticalDelayed = milestones.some(m => 
    m.level === 'L1' && m.status === 'Delayed'
  );
  
  if (variancePercent > 15 || criticalDelayed) return 'Red';
  if (variancePercent > 5) return 'Amber';
  return 'Green';
}
```

---

## 7. UI/UX Guidelines

### Brand Colors (OHB)
```css
:root {
  --ohb-teal: #2E7175;
  --ohb-teal-light: #0D8797;
  --ohb-gold: #C8962E;
  --ohb-beige: #DDD9C3;
  --ohb-dark-gray: #525252;
  --ohb-light-gold: #FFF2CB;
  
  /* Semantic */
  --status-green: #10B981;
  --status-amber: #F59E0B;
  --status-red: #EF4444;
}
```

### Design Principles
1. **Clean and institutional** — reflects government banking context
2. **Data-dense but readable** — PMs need information at a glance
3. **Minimal clicks** — common actions always visible
4. **Responsive** — works on laptop screens (1366px+)

### Key Interactions
- Hover on project card → show quick actions
- Click RAG indicator → show variance details
- Drag milestones on Gantt → update dates
- Click phase → expand deliverable checklist

---

## 8. Component Structure

```
src/
├── App.jsx                 # Main app with routing
├── main.jsx               # Entry point
├── index.css              # Global styles + CSS variables
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx    # Navigation sidebar
│   │   ├── Header.jsx     # Page header with actions
│   │   └── PageContainer.jsx
│   │
│   ├── portfolio/
│   │   ├── PortfolioDashboard.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── HealthBadge.jsx
│   │   ├── FilterBar.jsx
│   │   └── StatsRow.jsx
│   │
│   ├── project/
│   │   ├── ProjectDetail.jsx
│   │   ├── ProjectHeader.jsx
│   │   └── ProjectTabs.jsx
│   │
│   ├── schedule/
│   │   ├── GanttChart.jsx
│   │   ├── GanttRow.jsx
│   │   ├── TimelineHeader.jsx
│   │   └── MilestoneBar.jsx
│   │
│   ├── phase-gate/
│   │   ├── PhaseProgress.jsx
│   │   ├── PhaseCard.jsx
│   │   ├── DeliverableChecklist.jsx
│   │   └── GateReviewModal.jsx
│   │
│   └── common/
│       ├── Badge.jsx
│       ├── Button.jsx
│       ├── Modal.jsx
│       ├── Dropdown.jsx
│       └── DatePicker.jsx
│
├── hooks/
│   ├── useProjects.js     # Project CRUD operations
│   ├── useMilestones.js   # Milestone operations
│   ├── usePhaseGates.js   # Phase gate operations
│   └── useWorkingDays.js  # Working day calculations
│
├── utils/
│   ├── storage.js         # localStorage wrapper
│   ├── workingDays.js     # Sun-Thu calendar logic
│   ├── healthCalculator.js
│   └── constants.js       # Phases, deliverables, holidays
│
└── data/
    └── sampleData.js      # Demo projects for testing
```

---

## 9. localStorage Schema

```javascript
// Keys
const STORAGE_KEYS = {
  PROJECTS: 'ohb_hub_projects',
  MILESTONES: 'ohb_hub_milestones',
  PHASE_GATES: 'ohb_hub_phase_gates',
  SETTINGS: 'ohb_hub_settings',
};

// Example storage structure
localStorage.setItem('ohb_hub_projects', JSON.stringify([
  { id: 'proj-001', name: 'eKYC Refresh', ... },
  { id: 'proj-002', name: 'Digital SOP Library', ... },
]));
```

### Import/Export
- Export: Download all data as JSON file
- Import: Upload JSON file to restore data
- Include version number for migration support

---

## 10. Sample Data (for Testing)

Include 3-4 sample projects:

1. **eKYC Refresh** (Light, P3 Design, Green)
2. **Digital SOP & Process Library** (Full, P2 Plan & Define, Amber)
3. **Unified Helpdesk** (Full, P1 Initiate, Green)
4. **Core Banking Upgrade** (Full, P4 Execute, Red) — sample troubled project

---

## 11. Future Modules (Post-MVP)

1. **RAID Register** — Risk/Issue tracking with escalation
2. **Reporting Engine** — PDF/Excel exports
3. **Resource Capacity** — Team workload view
4. **Demand Pipeline** — Pre-project intake
5. **Document Repository** — Artifact storage links

---

## 12. Development Phases

### Phase 1: Foundation (Week 1)
- [ ] Project setup with Vite + React
- [ ] Global styles and CSS variables
- [ ] Layout components (Sidebar, Header)
- [ ] localStorage utilities
- [ ] Sample data

### Phase 2: Portfolio Dashboard (Week 1-2)
- [ ] Project list/grid view
- [ ] Health indicators
- [ ] Filtering and sorting
- [ ] Stats summary row
- [ ] Add/Edit project modal

### Phase 3: Schedule/Gantt (Week 2-3)
- [ ] Timeline header (weeks/months)
- [ ] Phase swimlanes
- [ ] Milestone bars
- [ ] Baseline overlay
- [ ] Working day calculations

### Phase 4: Phase Gates (Week 3-4)
- [ ] Phase progress visualization
- [ ] Deliverable checklists per phase
- [ ] Gate review workflow
- [ ] Completion tracking

### Phase 5: Polish (Week 4)
- [ ] Import/Export functionality
- [ ] Keyboard shortcuts
- [ ] Empty states
- [ ] Error handling
- [ ] Testing with real project data

---

## Quick Start Prompt for Claude Code

When starting a new session, paste this:

```
I'm building OHB Project Hub, a React PPM tool. 
See PROJECT_SPEC.md for full context.

Current task: [describe what you want to build]

Key constraints:
- React + Vite, no backend
- localStorage for persistence
- OHB brand colors (teal #2E7175, gold #C8962E)
- Sun-Thu working week (Oman calendar)
- 5-phase lifecycle: P1 Initiate → P2 Plan & Define → P3 Design → P4 Execute → P5 Close
```

---

*End of Specification*
