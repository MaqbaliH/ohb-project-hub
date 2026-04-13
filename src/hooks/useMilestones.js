import { useState, useCallback, useEffect } from 'react';
import { loadData, saveData } from '../utils/storage';
import { STORAGE_KEYS } from '../utils/constants';
import { sampleMilestones } from '../data/sampleData';

export function useMilestones() {
  const [milestones, setMilestones] = useState(() => {
    const stored = loadData(STORAGE_KEYS.MILESTONES);
    return stored || sampleMilestones;
  });

  useEffect(() => {
    saveData(STORAGE_KEYS.MILESTONES, milestones);
  }, [milestones]);

  const getMilestonesForProject = useCallback((projectId) => {
    return milestones.filter(m => m.projectId === projectId);
  }, [milestones]);

  const addMilestone = useCallback((milestone) => {
    const newMs = {
      ...milestone,
      id: 'ms-' + Date.now().toString(36),
    };
    setMilestones(prev => [...prev, newMs]);
    return newMs;
  }, []);

  const updateMilestone = useCallback((id, updates) => {
    setMilestones(prev => prev.map(m =>
      m.id === id ? { ...m, ...updates } : m
    ));
  }, []);

  const deleteMilestone = useCallback((id) => {
    setMilestones(prev => prev.filter(m => m.id !== id));
  }, []);

  return { milestones, getMilestonesForProject, addMilestone, updateMilestone, deleteMilestone, setMilestones };
}
