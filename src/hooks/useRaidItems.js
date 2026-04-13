import { useState, useCallback, useEffect } from 'react';
import { loadData, saveData } from '../utils/storage';
import { STORAGE_KEYS } from '../utils/constants';
import { sampleRaidItems } from '../data/sampleData';

export function useRaidItems() {
  const [raidItems, setRaidItems] = useState(() => {
    const stored = loadData(STORAGE_KEYS.RAID_ITEMS);
    return stored || sampleRaidItems;
  });

  useEffect(() => {
    saveData(STORAGE_KEYS.RAID_ITEMS, raidItems);
  }, [raidItems]);

  const getItemsForProject = useCallback((projectId) => {
    return raidItems.filter(r => r.projectId === projectId);
  }, [raidItems]);

  const addItem = useCallback((item) => {
    const newItem = {
      ...item,
      id: 'raid-' + Date.now().toString(36),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setRaidItems(prev => [...prev, newItem]);
    return newItem;
  }, []);

  const updateItem = useCallback((id, updates) => {
    setRaidItems(prev => prev.map(r =>
      r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r
    ));
  }, []);

  const deleteItem = useCallback((id) => {
    setRaidItems(prev => prev.filter(r => r.id !== id));
  }, []);

  const closeItem = useCallback((id) => {
    updateItem(id, { status: 'Closed', closedDate: new Date().toISOString().slice(0, 10) });
  }, [updateItem]);

  const reopenItem = useCallback((id) => {
    updateItem(id, { status: 'Open', closedDate: undefined });
  }, [updateItem]);

  return { raidItems, getItemsForProject, addItem, updateItem, deleteItem, closeItem, reopenItem, setRaidItems };
}
