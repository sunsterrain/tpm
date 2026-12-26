import English from "../i18n/English.ts";

/** Compiled translations by message id. */
type LocaleMessages = Record<string, any>;

export const map = new Map<string, LocaleMessages>([["en", English.messages]]);
const renderNothing = () => null;
function storeLocaleMessages({ locale, messages }: { locale: string; messages: LocaleMessages }) {
  map.set(locale, messages);
}

export const registerLocaleMessages =
  (locale: string) => (localeModule: { messages: LocaleMessages }) => {
    storeLocaleMessages({
      locale,
      messages: localeModule.messages,
    });
    return renderNothing;
  };

export const isStorageQuotaError = (error: any) => {
  if (!error) return false;
  const message = error.message || "";
  return (
    error.name === "QuotaExceededError" ||
    error.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
    error.code === 22 ||
    error.code === 1014 ||
    /quota|exceeded the quota|exceed(ed)?.*storage/i.test(message)
  );
};
