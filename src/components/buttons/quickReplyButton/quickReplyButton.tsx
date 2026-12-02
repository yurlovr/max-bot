import { type HTMLAttributes, type ReactNode } from 'react';

import classNames from 'classnames';

import styles from './quickReplyButton.module.scss';

export type TButtonProps = {
  className?: string;
  onClick?: HTMLAttributes<HTMLButtonElement>['onClick'];
  disabled?: boolean;
  children: ReactNode;
};

export const QuickReplyButton = ({
  className,
  onClick,
  disabled,
  children,
}: TButtonProps) => (
  <button
    className={classNames(styles.quickReplyButton, className)}
    onClick={onClick}
    disabled={disabled}
  >
    <div className={styles.text}>{children}</div>
  </button>
);
