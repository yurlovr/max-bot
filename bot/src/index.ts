import { Bot } from '@maxhub/max-bot-api-client-ts';
import type { UpdateType } from '@maxhub/max-bot-api-client-ts/types';
import { setTimeout as delay } from 'node:timers/promises';
import { loadConfig, type Config } from './config.js';
import { installHints, type Hints } from './hints.js';
import { closeTrustedFetch, trustedFetch } from './trustedFetch.js';

// Боту нужны только эти события, остальное MAX не присылает.
const ALLOWED_UPDATES: UpdateType[] = ['message_created', 'bot_started'];

// Библиотека сама повторяет запросы при сбоях сети и ошибках 5xx. Этот интервал —
// для случаев, когда опрос обновлений остановился целиком.
const POLLING_RESTART_DELAY_MS = 5000;

// Сколько ждать отправки ответов, начатых до команды на остановку.
const REPLY_DRAIN_TIMEOUT_MS = 5000;

// Как часто напоминать об остановке, если бот ещё запускался.
const STOP_CHECK_INTERVAL_MS = 1000;

const waitForStopSignal = (): Promise<NodeJS.Signals> =>
  new Promise(resolve => {
    process.once('SIGINT', resolve);
    process.once('SIGTERM', resolve);
  });

const runPolling = async (bot: Bot, config: Config, hints: Hints): Promise<void> => {
  let stopped = false;
  const stop = (reason: string): void => {
    if (stopped) return;
    stopped = true;
    console.log(`Остановка: ${reason}.`);
    bot.stopPolling();
  };

  if (config.lifetimeMinutes !== undefined) {
    const lifetimeMs = config.lifetimeMinutes * 60_000;
    setTimeout(() => stop('истекло время работы'), lifetimeMs);
  }
  process.once('SIGINT', () => stop('получен сигнал остановки'));
  process.once('SIGTERM', () => stop('получен сигнал остановки'));

  // Сигнал может прийти, пока бот ещё запускается: опрос начнётся уже после него.
  // Напоминаем об остановке каждую секунду — stopPolling() для незапущенного опроса ничего не делает.
  const reminder = setInterval(() => {
    if (stopped) bot.stopPolling();
  }, STOP_CHECK_INTERVAL_MS);

  while (!stopped) {
    try {
      await bot.start({
        mode: 'polling',
        options: { allowedUpdates: ALLOWED_UPDATES, retry: false },
      });
    } catch (error) {
      if (stopped) break;
      console.error('Не удалось запустить опрос обновлений.', error);
    }
    if (stopped) break;
    console.error(`Опрос обновлений прервался, перезапуск через ${POLLING_RESTART_DELAY_MS / 1000} с.`);
    await delay(POLLING_RESTART_DELAY_MS);
  }

  clearInterval(reminder);
  await hints.waitForReplies(REPLY_DRAIN_TIMEOUT_MS);
};

const runWebhook = async (
  bot: Bot,
  webhook: NonNullable<Config['webhook']>,
): Promise<void> => {
  await bot.start({
    mode: 'webhook',
    options: { ...webhook, allowedUpdates: ALLOWED_UPDATES },
  });
  console.log(`Сервер вебхука слушает порт ${webhook.port}.`);

  const signal = await waitForStopSignal();
  console.log(`Остановка: получен сигнал ${signal}.`);
  await bot.stopWebhook();
};

const main = async (): Promise<number> => {
  const config = loadConfig();
  const bot = new Bot(config.token, {
    clientOptions: { baseUrl: config.apiUrl, fetch: trustedFetch },
  });
  // Одна неудачная обработка не должна останавливать бота: записываем и работаем дальше.
  bot.catch((error, ctx) => {
    console.error('Ошибка при обработке обновления.', ctx.update, error);
  });
  const hints = installHints(bot);

  // Первое обращение к API проверяет токен и связь с MAX: при ошибке бот не запускается.
  const info = await bot.api.getMyInfo();
  const lifetime =
    config.lifetimeMinutes === undefined ? '' : `, до ${config.lifetimeMinutes} мин`;
  console.log(`Бот @${info.username} работает (${config.mode}${lifetime}).`);

  if (config.webhook) {
    await runWebhook(bot, config.webhook);
  } else {
    await runPolling(bot, config, hints);
  }
  await closeTrustedFetch();
  return 0;
};

main()
  .then(code => process.exit(code))
  .catch((error: unknown) => {
    console.error('Бот не запущен.', error);
    process.exit(1);
  });
