import { projectId, publicAnonKey } from './supabase/info';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-f8cd8d7f`;
const STORAGE_PREFIX = 'star_scientific_';
const USE_CLOUD_STORAGE = false; // Set to true to use Supabase cloud storage

// Cloud storage functions
async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'API request failed');
  }

  return response.json();
}

async function getFromCloud<T>(key: string): Promise<T | null> {
  const result = await fetchAPI(`/data/${key}`);
  return result.data || null;
}

async function setToCloud<T>(key: string, value: T): Promise<void> {
  await fetchAPI(`/data/${key}`, {
    method: 'POST',
    body: JSON.stringify({ value }),
  });
}

async function deleteFromCloud(key: string): Promise<void> {
  await fetchAPI(`/data/${key}`, {
    method: 'DELETE',
  });
}

// Local storage functions
function getFromLocal<T>(key: string): T | null {
  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key);
    if (item) {
      return JSON.parse(item) as T;
    }
    return null;
  } catch (error) {
    console.error(`Error getting local data for key "${key}":`, error);
    return null;
  }
}

function setToLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting local data for key "${key}":`, error);
    throw error;
  }
}

function deleteFromLocal(key: string): void {
  try {
    localStorage.removeItem(STORAGE_PREFIX + key);
  } catch (error) {
    console.error(`Error deleting local data for key "${key}":`, error);
    throw error;
  }
}

// Public API - automatically uses cloud or local storage
export async function getData<T>(key: string): Promise<T | null> {
  if (USE_CLOUD_STORAGE) {
    try {
      return await getFromCloud<T>(key);
    } catch (error) {
      console.error(`Cloud storage error, falling back to local storage:`, error);
      return getFromLocal<T>(key);
    }
  } else {
    return getFromLocal<T>(key);
  }
}

export async function setData<T>(key: string, value: T): Promise<void> {
  if (USE_CLOUD_STORAGE) {
    try {
      await setToCloud(key, value);
    } catch (error) {
      console.error(`Cloud storage error, falling back to local storage:`, error);
      setToLocal(key, value);
    }
  } else {
    setToLocal(key, value);
  }
}

export async function deleteData(key: string): Promise<void> {
  if (USE_CLOUD_STORAGE) {
    try {
      await deleteFromCloud(key);
    } catch (error) {
      console.error(`Cloud storage error, falling back to local storage:`, error);
      deleteFromLocal(key);
    }
  } else {
    deleteFromLocal(key);
  }
}
