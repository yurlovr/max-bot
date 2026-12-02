import { readFileSync } from 'node:fs';
import { rootCertificates } from 'node:tls';
import type { FetchFn } from '@maxhub/max-bot-api-client-ts';
import { Agent, fetch as undiciFetch } from 'undici';

// platform-api2.max.ru подписан российским корневым сертификатом, которого нет
// в стандартном хранилище доверия Node. Доверяем ему поверх обычных корней.
const maxRootCa = readFileSync(
  new URL('../certs/russian_trusted_root_ca.pem', import.meta.url),
  'utf8',
);

const agent = new Agent({ connect: { ca: [...rootCertificates, maxRootCa] } });

export const trustedFetch: FetchFn = (input, init) =>
  undiciFetch(input, {
    ...init,
    dispatcher: agent,
  } as Parameters<typeof undiciFetch>[1]) as unknown as Promise<Response>;

export const closeTrustedFetch = (): Promise<void> => agent.close();
