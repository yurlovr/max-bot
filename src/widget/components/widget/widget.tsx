import { useEffect, useMemo, useState } from 'react';

import { createLocalDialog, getHistoryKey } from '@/modules/dialog/localDialog';

import { ChatHeader } from '../chatHeader/chatHeader';
import { ScenarioChat } from '../scenarioChat/scenarioChat';

import styles from './widget.module.scss';

const Dialog = ({ sessionId }: { sessionId: string }) => {
  const service = useMemo(() => createLocalDialog(sessionId), [sessionId]);
  const [state, setState] = useState(() => service.getState());

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.storageArea !== window.localStorage) return;
      if (event.key !== null && event.key !== getHistoryKey(sessionId)) return;
      setState(service.syncFromStorage());
    };

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [service, sessionId]);

  return (
    <>
      <ChatHeader onReset={() => setState(service.reset())} />
      <ScenarioChat
        steps={state.steps}
        error={state.error}
        onRetry={() => setState(service.retry())}
        onChoose={target => setState(service.choose(target))}
      />
    </>
  );
};

export const Widget = ({ sessionId }: { sessionId: string }) => (
  <div className={styles.overlay}>
    <div className={styles.layout}>
      <Dialog key={sessionId} sessionId={sessionId} />
    </div>
  </div>
);
