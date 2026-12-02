import { Fragment, useEffect, useRef } from 'react';

import { QuickReplyButton, RetryButton } from '@/components';
import type { DialogStep } from '@/modules/dialog/localDialog';
import { openLinkInMax } from '@/max/bridge';

import styles from './scenarioChat.module.scss';

const formatText = (text: string) => {
  const parts = text.split(
    /(<a href="https:\/\/[^"\s]+" target="_blank" rel="noopener noreferrer">[^<]*<\/a>|\*\*[^*]+\*\*|\n)/g,
  );
  return parts.map((part, index) => {
    if (part === '\n') return <br key={index} />;
    if (part.startsWith('**') && part.endsWith('**'))
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    const link = part.match(
      /^<a href="(https:\/\/[^"\s]+)" target="_blank" rel="noopener noreferrer">([^<]*)<\/a>$/,
    );
    if (link)
      return (
        <a
          key={index}
          href={link[1]}
          target='_blank'
          rel='noopener noreferrer'
          onClick={event => {
            // Внутри MAX ссылку открывает мост, в браузере — сама страница.
            if (openLinkInMax(link[1])) event.preventDefault();
          }}
        >
          {link[2]}
        </a>
      );
    return <Fragment key={index}>{part}</Fragment>;
  });
};

export const ScenarioChat = ({
  steps,
  onChoose,
  onRetry,
  error,
}: {
  steps: DialogStep[];
  error: boolean;
  onChoose: (target: string) => void;
  onRetry: () => void;
}) => {
  const bottom = useRef<HTMLDivElement>(null);
  useEffect(() => {
    bottom.current?.scrollIntoView({ block: 'end' });
  }, [steps, error]);

  return (
    <div className={styles.scroll}>
      <div className={styles.list}>
        {steps.map(({ node, choice }, index) => (
          <Fragment key={index}>
            {choice && <div className={styles.user}>{choice}</div>}
            <div className={styles.bot}>
              <div className={styles.text}>{formatText(node.text)}</div>
              <div className={styles.buttons}>
                {node.buttons.map((button, buttonIndex) => (
                  <QuickReplyButton
                    key={buttonIndex}
                    disabled={index !== steps.length - 1}
                    onClick={() => onChoose(button.target)}
                  >
                    {button.text}
                  </QuickReplyButton>
                ))}
              </div>
            </div>
          </Fragment>
        ))}
        {error && (
          <div className={styles.bot} role='alert'>
            <div className={styles.text}>
              Произошла ошибка, попробуйте позднее.
            </div>
            <div className={styles.retry}>
              <RetryButton onClick={onRetry}>Попробовать снова</RetryButton>
            </div>
          </div>
        )}
        <div ref={bottom} />
      </div>
    </div>
  );
};
