import English from "../i18n/English.js";

export const map = new Map([["en", English.messages]]);
const renderNothing = () => null;
function storeLocaleMessages({ locale, messages }) {
  map.set(locale, messages);
}

export const registerLocaleMessages = (locale) => (localeModule) => {
  storeLocaleMessages({
    locale,
    messages: localeModule.messages,
  });
  return renderNothing;
};

export const isStorageQuotaError = (error) => {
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
