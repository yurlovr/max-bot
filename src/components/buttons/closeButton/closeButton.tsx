import { type HTMLAttributes } from 'react';

import classNames from 'classnames';

import { CloseIcon } from '../../icons';

import styles from './closeButton.module.scss';

export type TButtonProps = {
  className?: string;
  onClick?: HTMLAttributes<HTMLButtonElement>['onClick'];
};

export const CloseButton = ({ className, onClick }: TButtonProps) => (
  <button
    className={classNames(styles.closeButton, className)}
    onClick={onClick}
    aria-label='Закрыть чат'
  >
    <CloseIcon className={styles.icon} />
  </button>
);
