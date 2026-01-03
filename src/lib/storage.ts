import { ContentPatch } from './contentPatch';

const STORAGE_KEY = 'studio-content-patch';

export const savePatch = (patch: ContentPatch) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patch));
  } catch (error) {
    console.error('Failed to save patch', error);
  }
};

export const loadPatch = (): ContentPatch | undefined => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw) as ContentPatch;
  } catch (error) {
    console.error('Failed to load patch', error);
    return undefined;
  }
};

export const clearPatch = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear patch', error);
  }
};
