import { type HTMLAttributes, type ReactNode } from 'react';

import classNames from 'classnames';

import styles from './clearChatButton.module.scss';

export type TButtonProps = {
  className?: string;
  onClick?: HTMLAttributes<HTMLButtonElement>['onClick'];
  children: ReactNode;
  loading?: boolean;
};

export const ClearChatButton = ({
  className,
  onClick,
  children,
  loading = false,
}: TButtonProps) => (
  <button
    className={classNames(
      styles.clearChatButton,
      {
        [styles.isLoading]: loading,
      },
      className,
    )}
    onClick={onClick}
  >
    <span
      aria-hidden='true'
      className={classNames(styles.loaderIcon, {
        [styles.isLoading]: loading,
      })}
    >
      ↻
    </span>
    <div className={styles.text}>{children}</div>
  </button>
);
