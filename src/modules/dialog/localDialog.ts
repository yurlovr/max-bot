import { scenarioData, type ScenarioNode } from '@/scenario';
import { clearStorageError, hasStorageError } from '@/utils/localStorage';

export type DialogStep = { node: ScenarioNode; choice?: string };
export type DialogState = { steps: DialogStep[]; error: boolean };

export interface DialogService {
  getState(): DialogState;
  choose(target: string): DialogState;
  reset(): DialogState;
  syncFromStorage(): DialogState;
  retry(): DialogState;
}

const prefix = 'recommendationChatHistory:';

export const getHistoryKey = (sessionId: string) => prefix + sessionId;

export function createLocalDialog(sessionId: string): DialogService {
  const key = getHistoryKey(sessionId);
  let path: string[] = [];
  let error = false;

  const buildSteps = (targets: string[]): DialogStep[] | null => {
    const start = scenarioData.start;
    if (!start) return null;
    const steps: DialogStep[] = [{ node: start }];
    let current = start;
    for (const target of targets) {
      const button = current.buttons.find(item => item.target === target);
      const next = scenarioData[target];
      if (!button || !next) return null;
      steps.push({ node: next, choice: button.text });
      current = next;
    }
    return steps;
  };

  const fail = () => {
    error = true;
    path = [];
    try {
      localStorage.removeItem(key);
    } catch {
      // The browser can also prevent removal; still display the error.
    }
  };

  const readHistory = () => {
    const raw = localStorage.getItem(key);
    const saved: unknown = raw === null ? [] : JSON.parse(raw);
    if (
      !Array.isArray(saved) ||
      !saved.every(item => typeof item === 'string') ||
      !buildSteps(saved)
    ) {
      throw new Error('Invalid dialog history');
    }
    return saved;
  };

  try {
    if (hasStorageError()) throw new Error('Storage unavailable');
    path = readHistory();
  } catch {
    fail();
  }

  const getState = (): DialogState => ({
    steps: error ? [] : (buildSteps(path) ?? []),
    error,
  });
  return {
    getState,
    choose(target) {
      if (error) return getState();
      const next = [...path, target];
      if (!buildSteps(next)) {
        fail();
        return getState();
      }
      try {
        localStorage.setItem(key, JSON.stringify(next));
        path = next;
      } catch {
        fail();
      }
      return getState();
    },
    syncFromStorage() {
      try {
        path = readHistory();
        error = false;
      } catch {
        fail();
      }
      return getState();
    },
    retry() {
      path = [];
      try {
        localStorage.getItem(key);
        localStorage.setItem(key, JSON.stringify(path));
        localStorage.removeItem(key);
        if (!buildSteps(path)) throw new Error('Invalid scenario');
        clearStorageError();
        error = false;
      } catch {
        fail();
      }
      return getState();
    },
    reset() {
      path = [];
      try {
        localStorage.removeItem(key);
        clearStorageError();
        error = false;
        if (!buildSteps(path)) fail();
      } catch {
        fail();
      }
      return getState();
    },
  };
}
