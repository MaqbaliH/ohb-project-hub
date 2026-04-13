import { useState, useCallback, useEffect } from 'react';
import { loadData, saveData } from '../utils/storage';
import { STORAGE_KEYS } from '../utils/constants';
import { samplePhaseGates } from '../data/sampleData';

export function usePhaseGates() {
  const [phaseGates, setPhaseGates] = useState(() => {
    const stored = loadData(STORAGE_KEYS.PHASE_GATES);
    return stored || samplePhaseGates;
  });

  useEffect(() => {
    saveData(STORAGE_KEYS.PHASE_GATES, phaseGates);
  }, [phaseGates]);

  const getGatesForProject = useCallback((projectId) => {
    return phaseGates.filter(g => g.projectId === projectId);
  }, [phaseGates]);

  const getGate = useCallback((projectId, phase) => {
    return phaseGates.find(g => g.projectId === projectId && g.phase === phase);
  }, [phaseGates]);

  const updateGate = useCallback((id, updates) => {
    setPhaseGates(prev => prev.map(g =>
      g.id === id ? { ...g, ...updates } : g
    ));
  }, []);

  const toggleDeliverable = useCallback((gateId, deliverableId) => {
    setPhaseGates(prev => prev.map(g => {
      if (g.id !== gateId) return g;
      return {
        ...g,
        deliverables: g.deliverables.map(d => {
          if (d.id !== deliverableId) return d;
          const completed = !d.completed;
          return {
            ...d,
            completed,
            completedDate: completed ? new Date().toISOString().slice(0, 10) : undefined,
          };
        }),
      };
    }));
  }, []);

  const requestReview = useCallback((gateId) => {
    updateGate(gateId, { reviewStatus: 'In Review' });
  }, [updateGate]);

  const approveGate = useCallback((gateId, reviewedBy, notes = '') => {
    updateGate(gateId, {
      reviewStatus: 'Approved',
      reviewDate: new Date().toISOString().slice(0, 10),
      reviewedBy,
      reviewNotes: notes,
      completedAt: new Date().toISOString(),
    });
  }, [updateGate]);

  const rejectGate = useCallback((gateId, reviewedBy, notes = '') => {
    updateGate(gateId, {
      reviewStatus: 'Rejected',
      reviewDate: new Date().toISOString().slice(0, 10),
      reviewedBy,
      reviewNotes: notes,
    });
  }, [updateGate]);

  const addGate = useCallback((gate) => {
    const newGate = {
      ...gate,
      id: 'pg-' + Date.now().toString(36),
      enteredAt: new Date().toISOString(),
      reviewStatus: 'Pending',
    };
    setPhaseGates(prev => [...prev, newGate]);
    return newGate;
  }, []);

  return {
    phaseGates, getGatesForProject, getGate, updateGate,
    toggleDeliverable, requestReview, approveGate, rejectGate, addGate, setPhaseGates,
  };
}
