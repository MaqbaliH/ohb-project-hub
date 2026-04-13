import { useState, useCallback, useEffect } from 'react';
import { loadData, saveData } from '../utils/storage';
import { STORAGE_KEYS } from '../utils/constants';
import { sampleProjects } from '../data/sampleData';
import { calculateHealth } from '../utils/healthCalculator';

export function useProjects(milestones = []) {
  const [projects, setProjects] = useState(() => {
    const stored = loadData(STORAGE_KEYS.PROJECTS);
    return stored || sampleProjects;
  });

  useEffect(() => {
    saveData(STORAGE_KEYS.PROJECTS, projects);
  }, [projects]);

  const recalculateHealth = useCallback((projectList, allMilestones) => {
    return projectList.map(p => ({
      ...p,
      health: calculateHealth(p, allMilestones.filter(m => m.projectId === p.id)),
    }));
  }, []);

  const addProject = useCallback((project) => {
    const newProject = {
      ...project,
      id: 'proj-' + Date.now().toString(36),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setProjects(prev => [...prev, newProject]);
    return newProject;
  }, []);

  const updateProject = useCallback((id, updates) => {
    setProjects(prev => prev.map(p =>
      p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
    ));
  }, []);

  const deleteProject = useCallback((id) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  }, []);

  const getProject = useCallback((id) => {
    return projects.find(p => p.id === id);
  }, [projects]);

  const refreshHealth = useCallback(() => {
    setProjects(prev => recalculateHealth(prev, milestones));
  }, [milestones, recalculateHealth]);

  return { projects, addProject, updateProject, deleteProject, getProject, refreshHealth, setProjects };
}
