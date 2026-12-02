import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

export type BotMode = 'polling' | 'webhook';

export type Config = {
  token: string;
  mode: BotMode;
  /** Адрес Bot API. Меняется только для локальной проверки на заглушке. */
  apiUrl?: string;
  /** Через сколько минут остановиться. Без значения бот работает до ручной остановки. */
  lifetimeMinutes?: number;
  /** Настройки режима webhook. */
  webhook?: {
    domain: string;
    port: number;
    secret: string;
  };
};

const WEBHOOK_SECRET_LENGTH = { min: 5, max: 256 };
const DEFAULT_WEBHOOK_PORT = 3000;

// Значения берутся из bot/.env рядом с package.json. Переменные окружения важнее файла.
const loadEnvFile = (): void => {
  const envFile = new URL('../.env', import.meta.url);
  if (!existsSync(envFile)) return;
  const values = parseEnv(readFileSync(envFile, 'utf8'));
  for (const [name, value] of Object.entries(values)) {
    process.env[name] ??= value;
  }
};

const readValue = (name: string): string => {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Не задана переменная окружения ${name}.`);
  }
  return value;
};

const readLifetimeMinutes = (): number | undefined => {
  const raw = process.env.MAX_BOT_LIFETIME_MINUTES?.trim();
  if (!raw) return undefined;
  const minutes = Number(raw);
  if (!(minutes > 0)) {
    throw new Error(
      `Некорректное значение MAX_BOT_LIFETIME_MINUTES: «${raw}». Ожидается положительное число минут.`,
    );
  }
  return minutes;
};

const readWebhook = (): NonNullable<Config['webhook']> => {
  const secret = readValue('MAX_WEBHOOK_SECRET');
  const { min, max } = WEBHOOK_SECRET_LENGTH;
  if (secret.length < min || secret.length > max) {
    throw new Error(
      `Некорректное значение MAX_WEBHOOK_SECRET: ${secret.length} символов, а нужно от ${min} до ${max}.`,
    );
  }
  const port = Number(process.env.PORT?.trim() || DEFAULT_WEBHOOK_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Некорректное значение PORT: «${process.env.PORT}».`);
  }
  return { domain: readValue('MAX_WEBHOOK_DOMAIN'), port, secret };
};

const readMode = (): BotMode => {
  const mode = process.env.MAX_BOT_MODE?.trim() || 'polling';
  if (mode !== 'polling' && mode !== 'webhook') {
    throw new Error(`Некорректное значение MAX_BOT_MODE: «${mode}». Допустимы polling и webhook.`);
  }
  return mode;
};

export const loadConfig = (): Config => {
  loadEnvFile();

  const mode = readMode();
  return {
    token: readValue('MAX_BOT_TOKEN'),
    mode,
    apiUrl: process.env.MAX_BOT_API_URL?.trim() || undefined,
    lifetimeMinutes: mode === 'polling' ? readLifetimeMinutes() : undefined,
    webhook: mode === 'webhook' ? readWebhook() : undefined,
  };
};
