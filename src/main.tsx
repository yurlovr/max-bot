import { createRoot } from 'react-dom/client';

import { getMaxUserId } from '@/max/bridge';
import { getOrCreateSession } from '@/utils/localStorage';

import { App } from './App';

// Внутри MAX история привязана к пользователю, иначе — к локальному идентификатору.
const maxUserId = getMaxUserId();
const sessionId = maxUserId === null ? getOrCreateSession() : String(maxUserId);

createRoot(document.getElementById('root')!).render(
  <App sessionId={sessionId} />,
);
