/**
 * Local Storage Management
 * Handles reading and writing app data to browser's local storage
 */

import type { AppData } from './types';
import { generateSampleAppData } from './sampleData';

const STORAGE_KEY = 'invoice-tracker-app-data';
const DATA_VERSION = '1.0';

interface StoredData {
  version: string;
  data: AppData;
}

/**
 * Initialize app data if it doesn't exist in local storage
 * Uses sample data for initial population
 */
export const initializeAppData = (): void => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      const sampleData = generateSampleAppData();
      saveAppData(sampleData);
      console.log('✓ App initialized with sample data');
    }
  } catch (error) {
    console.error('Failed to initialize app data:', error);
  }
};

/**
 * Load all app data from local storage
 */
export const loadAppData = (): AppData | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      console.warn('No app data found in storage');
      return null;
    }

    const parsed: StoredData = JSON.parse(stored);

    // Version compatibility check
    if (parsed.version !== DATA_VERSION) {
      console.warn(`Data version mismatch. Expected ${DATA_VERSION}, got ${parsed.version}`);
    }

    return parsed.data;
  } catch (error) {
    console.error('Failed to load app data:', error);
    return null;
  }
};

/**
 * Save all app data to local storage
 */
export const saveAppData = (data: AppData): void => {
  try {
    const toStore: StoredData = {
      version: DATA_VERSION,
      data,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    console.log('✓ App data saved');
  } catch (error) {
    console.error('Failed to save app data:', error);
  }
};

/**
 * Clear all app data from local storage
 */
export const clearAppData = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    console.log('✓ App data cleared');
  } catch (error) {
    console.error('Failed to clear app data:', error);
  }
};

/**
 * Reset app data to sample data
 */
export const resetToSampleData = (): void => {
  try {
    const sampleData = generateSampleAppData();
    saveAppData(sampleData);
    console.log('✓ App reset to sample data');
  } catch (error) {
    console.error('Failed to reset to sample data:', error);
  }
};

/**
 * Export app data as JSON file
 */
export const exportAppData = (): void => {
  try {
    const data = loadAppData();
    if (!data) {
      console.error('No data to export');
      return;
    }

    const exportData = JSON.stringify(data, null, 2);
    const blob = new Blob([exportData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `invoice-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    console.log('✓ App data exported');
  } catch (error) {
    console.error('Failed to export app data:', error);
  }
};

/**
 * Import app data from JSON file
 */
export const importAppData = (file: File): Promise<boolean> => {
  return new Promise((resolve) => {
    try {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          if (!event.target?.result) {
            throw new Error('File reading failed');
          }

          const imported = JSON.parse(
            event.target.result as string
          ) as AppData;

          // Basic validation
          if (!imported.appSettings || !Array.isArray(imported.clients)) {
            throw new Error('Invalid data format');
          }

          saveAppData(imported);
          console.log('✓ App data imported successfully');
          resolve(true);
        } catch (error) {
          console.error('Failed to parse imported data:', error);
          resolve(false);
        }
      };

      reader.readAsText(file);
    } catch (error) {
      console.error('Failed to import app data:', error);
      resolve(false);
    }
  });
};

/**
 * Get storage usage info
 */
export const getStorageInfo = (): {
  used: number;
  available: number;
  percentage: number;
} | null => {
  try {
    // Note: This is a rough estimate as browsers don't expose quota API consistently
    const stored = localStorage.getItem(STORAGE_KEY);
    const used = stored ? new Blob([stored]).size : 0;

    return {
      used,
      available: 5 * 1024 * 1024, // Assume 5MB typical limit
      percentage: (used / (5 * 1024 * 1024)) * 100,
    };
  } catch (error) {
    console.error('Failed to get storage info:', error);
    return null;
  }
};
