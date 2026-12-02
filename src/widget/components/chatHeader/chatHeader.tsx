import { ClearChatButton, CloseButton, Logo } from '@/components';
import { closeApp } from '@/max/bridge';

import styles from './chatHeader.module.scss';

export const ChatHeader = ({ onReset }: { onReset: () => void }) => {
  return (
    <div className={styles.header}>
      <div className={styles.controls}>
        <ClearChatButton onClick={onReset}>Очистить чат</ClearChatButton>
        <CloseButton onClick={closeApp} />
      </div>
      <div className={styles.botInfo}>
        <Logo className={styles.logo} />
        <div>
          <div className={styles.botName}>Культура Владимирской области</div>
          <div className={styles.botStatus}>● онлайн (бот)</div>
        </div>
      </div>
    </div>
  );
};
