const STORAGE_KEY = 'language';

export const DEFAULT_LANGUAGE = 'vi';
const supportedLanguages = new Set(['vi', 'en']);

export function normalizeLanguage(value) {
  return supportedLanguages.has(value) ? value : DEFAULT_LANGUAGE;
}

export function readLanguage(getStorage = () => window.localStorage) {
  try {
    return normalizeLanguage(getStorage()?.getItem(STORAGE_KEY));
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function persistLanguage(language, getStorage = () => window.localStorage) {
  try {
    getStorage()?.setItem(STORAGE_KEY, normalizeLanguage(language));
  } catch {
    // The language toggle remains usable if browser storage is blocked.
  }
}
