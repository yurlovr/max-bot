import type { Bot, Context } from '@maxhub/max-bot-api-client-ts';

export const START_HINT = 'Для начала нажмите кнопку «Старт»';
export const REPLY_HINT = 'Нажмите кнопку «Старт»';

// MAX принимает не больше двух сообщений в секунду на диалог. Пауза также убирает
// дубль, когда нажатие «Начать» приходит двумя событиями подряд.
const REPLY_INTERVAL_MS = 2000;

type ReplyTarget = Pick<Context, 'chatId' | 'reply'>;

export type Hints = {
  // Ждёт отправки ответов, которые уже начаты, но не дольше timeoutMs.
  waitForReplies(timeoutMs: number): Promise<void>;
};

export const installHints = (bot: Bot): Hints => {
  const lastReplyAt = new Map<number, number>();
  const sending = new Set<Promise<unknown>>();

  const reply = (ctx: ReplyTarget, text: string): Promise<unknown> | undefined => {
    const { chatId } = ctx;
    if (chatId === null || chatId === undefined) return undefined;

    const last = lastReplyAt.get(chatId);
    if (last !== undefined && Date.now() - last < REPLY_INTERVAL_MS) return undefined;
    lastReplyAt.set(chatId, Date.now());

    const request = ctx.reply(text);
    sending.add(request);
    // Ошибка отправки идёт дальше в обработчик ошибок бота; здесь нужно только
    // убрать запрос из очереди.
    void request.then(
      () => sending.delete(request),
      () => sending.delete(request),
    );
    return request;
  };

  // Пользователь нажал «Начать»: подсказываем, где кнопка запуска приложения.
  bot.on('bot_started', ctx => reply(ctx, START_HINT));

  // Любое сообщение пользователя в личном чате получает ту же подсказку.
  bot.on('message_created', ctx => {
    const { message } = ctx;
    if (!message) return;
    // Отвечаем только в личном чате и не реагируем на собственные сообщения,
    // иначе бот может уйти в бесконечный диалог с самим собой.
    if (message.recipient.chat_type !== 'dialog') return;
    const senderId = message.sender?.user_id;
    if (senderId !== undefined && senderId === ctx.myId) return;
    return reply(ctx, REPLY_HINT);
  });

  return {
    waitForReplies: async timeoutMs => {
      // Обработчики уже полученных обновлений начинают отправку в следующих микрозадачах.
      await new Promise<void>(resolve => setImmediate(resolve));
      await new Promise<void>(resolve => {
        const timer = setTimeout(resolve, timeoutMs);
        void Promise.allSettled([...sending]).then(() => {
          clearTimeout(timer);
          resolve();
        });
      });
    },
  };
};
