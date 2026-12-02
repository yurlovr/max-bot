/**
 * MAX Bridge — `window.WebApp`.
 * Описаны только члены, которые использует приложение.
 * Полная документация: https://dev.max.ru/docs/webapps/bridge
 */
export {};

declare global {
  interface MaxWebAppInitDataUser {
    id: number;
    first_name: string;
    last_name: string;
    username: string;
    language_code: string;
    photo_url: string;
  }

  interface MaxWebAppInitDataChat {
    id: number;
    type: 'DIALOG' | 'CHAT' | 'CHANNEL';
  }

  /** Разобранный `initData`. Вне MAX объект пуст. */
  interface MaxWebAppInitData {
    query_id?: string;
    ip?: string;
    auth_date?: number;
    hash?: string;
    user?: MaxWebAppInitDataUser;
    chat?: MaxWebAppInitDataChat;
    start_param?: string;
  }

  interface MaxWebApp {
    /** Сырые данные запуска. Непусты только при открытии из MAX. */
    readonly initData: string | null;
    readonly initDataUnsafe: MaxWebAppInitData;
    readonly platform: 'ios' | 'android' | 'desktop' | 'web' | null;
    /** Закрывает мини-приложение. */
    close(): void;
    /** Открывает адрес во внешнем браузере; нужен предшествующий клик пользователя. */
    openLink(url: string): void;
    /** Открывает ссылку `https://max.ru/…` внутри MAX. */
    openMaxLink(url: string): void;
  }

  interface Window {
    /** Отсутствует, если скрипт моста не загрузился. */
    WebApp?: MaxWebApp;
  }
}
