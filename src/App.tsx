import { Widget } from '@/widget';

import '@/assets/styles/index.scss';

export const App = ({ sessionId }: { sessionId: string }) => (
  <div className='vars'>
    <Widget sessionId={sessionId} />
  </div>
);
