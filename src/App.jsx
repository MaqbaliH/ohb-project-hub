import { useState, useCallback } from 'react';
import './index.css';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import PortfolioDashboard from './components/portfolio/PortfolioDashboard';
import AddProjectModal from './components/portfolio/AddProjectModal';
import ProjectDetail from './components/project/ProjectDetail';
import ScheduleOverview from './components/schedule/ScheduleOverview';
import { useProjects } from './hooks/useProjects';
import { useMilestones } from './hooks/useMilestones';
import { usePhaseGates } from './hooks/usePhaseGates';
import { useRaidItems } from './hooks/useRaidItems';
import { exportAllData, importAllData } from './utils/storage';
import { STORAGE_KEYS } from './utils/constants';

export default function App() {
  const { milestones, getMilestonesForProject, addMilestone, updateMilestone, deleteMilestone, setMilestones } = useMilestones();
  const { projects, addProject, updateProject, deleteProject, getProject, setProjects } = useProjects(milestones);
  const { phaseGates, getGatesForProject, toggleDeliverable, requestReview, approveGate, rejectGate, setPhaseGates } = usePhaseGates();
  const { raidItems, addItem: addRaid, updateItem: updateRaid, deleteItem: deleteRaid, closeItem: closeRaid, reopenItem: reopenRaid, setRaidItems } = useRaidItems();

  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editProject, setEditProject] = useState(null);

  const handleNavigate = useCallback((view) => {
    setCurrentView(view);
    setSelectedProjectId(null);
  }, []);

  const handleSelectProject = useCallback((id) => {
    setSelectedProjectId(id);
    setCurrentView('project-detail');
  }, []);

  const handleBack = useCallback(() => {
    setSelectedProjectId(null);
    setCurrentView('dashboard');
  }, []);

  const handleSaveProject = useCallback((formData) => {
    if (editProject) {
      updateProject(editProject.id, formData);
    } else {
      addProject(formData);
    }
    setEditProject(null);
  }, [editProject, updateProject, addProject]);

  const handleEditProject = useCallback((project) => {
    setEditProject(project);
    setShowAddModal(true);
  }, []);

  const handleDeleteProject = useCallback((id) => {
    deleteProject(id);
    setSelectedProjectId(null);
    setCurrentView('dashboard');
  }, [deleteProject]);

  const handleExport = useCallback(() => {
    exportAllData(STORAGE_KEYS);
  }, []);

  const handleImport = useCallback(async (file) => {
    try {
      const data = await importAllData(file, STORAGE_KEYS);
      if (data.PROJECTS) setProjects(data.PROJECTS);
      if (data.MILESTONES) setMilestones(data.MILESTONES);
      if (data.PHASE_GATES) setPhaseGates(data.PHASE_GATES);
      if (data.RAID_ITEMS) setRaidItems(data.RAID_ITEMS);
    } catch (err) {
      alert('Import failed: ' + err.message);
    }
  }, [setProjects, setMilestones, setPhaseGates, setRaidItems]);

  const selectedProject = selectedProjectId ? getProject(selectedProjectId) : null;

  // Header config per view
  let headerTitle = 'Portfolio Dashboard';
  let headerSubtitle = `${projects.length} projects`;
  let headerAction = () => { setEditProject(null); setShowAddModal(true); };
  let headerActionLabel = 'New Project';
  let headerBack = null;
  let breadcrumb = null;

  if (currentView === 'projects') {
    headerTitle = 'Projects';
    headerSubtitle = `${projects.length} projects`;
  }

  if (currentView === 'schedule') {
    headerTitle = 'Schedule';
    headerSubtitle = `${milestones.length} milestones across ${projects.length} projects`;
    headerAction = null;
    headerActionLabel = null;
  }

  if (currentView === 'project-detail' && selectedProject) {
    headerTitle = selectedProject.name;
    headerSubtitle = `${selectedProject.code} · ${selectedProject.currentPhase}`;
    headerAction = null;
    headerActionLabel = null;
    headerBack = handleBack;
    breadcrumb = [
      { label: 'Portfolio', onClick: handleBack },
      { label: selectedProject.name },
    ];
  }

  return (
    <div className="app-layout">
      <Sidebar
        currentView={currentView}
        onNavigate={handleNavigate}
        onExport={handleExport}
        onImport={handleImport}
      />

      <div className="main-content">
        <Header
          title={headerTitle}
          subtitle={headerSubtitle}
          breadcrumb={breadcrumb}
          onBack={headerBack}
          onAction={headerAction}
          actionLabel={headerActionLabel}
          sidebarCollapsed={false}
        />

        <div className="page-content">
          {(currentView === 'dashboard' || currentView === 'projects') && (
            <PortfolioDashboard
              projects={projects}
              onSelectProject={handleSelectProject}
            />
          )}

          {currentView === 'schedule' && (
            <ScheduleOverview
              projects={projects}
              milestones={milestones}
              onSelectProject={handleSelectProject}
            />
          )}

          {currentView === 'project-detail' && selectedProject && (
            <ProjectDetail
              project={selectedProject}
              milestones={milestones}
              phaseGates={phaseGates}
              raidItems={raidItems}
              onUpdateMilestone={updateMilestone}
              onToggleDeliverable={toggleDeliverable}
              onRequestReview={requestReview}
              onApproveGate={approveGate}
              onRejectGate={rejectGate}
              onEditProject={handleEditProject}
              onDeleteProject={handleDeleteProject}
              onAddRaid={addRaid}
              onUpdateRaid={updateRaid}
              onDeleteRaid={deleteRaid}
              onCloseRaid={closeRaid}
              onReopenRaid={reopenRaid}
            />
          )}
        </div>
      </div>

      <AddProjectModal
        open={showAddModal}
        onClose={() => { setShowAddModal(false); setEditProject(null); }}
        onSave={handleSaveProject}
        editProject={editProject}
      />
    </div>
  );
}
