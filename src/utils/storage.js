const DATA_VERSION = 1;

export function loadData(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function removeData(key) {
  localStorage.removeItem(key);
}

export function exportAllData(storageKeys) {
  const data = { _version: DATA_VERSION, _exportedAt: new Date().toISOString() };
  for (const [label, key] of Object.entries(storageKeys)) {
    data[label] = loadData(key) || [];
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ohb-project-hub-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importAllData(file, storageKeys) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        for (const [label, key] of Object.entries(storageKeys)) {
          if (data[label]) {
            saveData(key, data[label]);
          }
        }
        resolve(data);
      } catch (err) {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
