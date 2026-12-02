/**
 * Мост MAX, если мини-приложение открыто из MAX.
 * Скрипт моста создаёт `window.WebApp` и в обычном браузере,
 * поэтому признак запуска внутри MAX — непустой `initData`.
 */
const getMaxWebApp = () => {
  const webApp = window.WebApp;
  return typeof webApp?.initData === 'string' && webApp.initData.length > 0
    ? webApp
    : undefined;
};

export const isInsideMax = () => getMaxWebApp() !== undefined;

/** Id пользователя MAX или `null` вне MAX. */
export const getMaxUserId = (): number | null => {
  const id = getMaxWebApp()?.initDataUnsafe?.user?.id;
  return typeof id === 'number' && Number.isFinite(id) ? id : null;
};

/** Закрывает мини-приложение. Вне MAX ничего не делает. */
export const closeApp = () => {
  getMaxWebApp()?.close();
};

/**
 * Открывает ссылку через мост и сообщает, открыл ли её.
 * Адреса на `max.ru` открываются внутри MAX, остальные — во внешнем браузере.
 */
export const openLinkInMax = (url: string): boolean => {
  const webApp = getMaxWebApp();
  if (!webApp) return false;
  const { hostname } = new URL(url);
  if (hostname === 'max.ru' || hostname.endsWith('.max.ru')) {
    webApp.openMaxLink(url);
  } else {
    webApp.openLink(url);
  }
  return true;
};
