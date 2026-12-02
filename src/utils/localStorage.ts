const sessionKey = 'recommendationChatSessionId';
let memorySession: string | null = null;
let storageError = false;

// `randomUUID` доступен только в защищённом контексте (https или localhost),
// поэтому для http оставлен запасной вариант.
const createSessionId = () =>
  crypto.randomUUID?.() ??
  Array.from(
    crypto.getRandomValues(new Uint8Array(16)),
    byte => byte.toString(16).padStart(2, '0'),
  ).join('');

export const hasStorageError = () => storageError;
export const clearStorageError = () => {
  storageError = false;
};

export const getSession = () => {
  try {
    return localStorage.getItem(sessionKey) || memorySession;
  } catch {
    storageError = true;
    return memorySession;
  }
};

export const setSession = () => {
  const sessionId = createSessionId();
  memorySession = sessionId;
  try {
    localStorage.setItem(sessionKey, sessionId);
  } catch {
    storageError = true;
  }
  return sessionId;
};

export const getOrCreateSession = () => getSession() || setSession();
