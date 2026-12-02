import classNames from 'classnames';

import { LogoIcon } from './logo-icon';
import styles from './logo.module.scss';

type TProps = {
  className: string;
};

export const Logo = ({ className }: TProps) => (
  <span className={classNames(styles.logo, className)} aria-hidden='true'>
    <LogoIcon />
  </span>
);
