import BuiltInPromptCatalog from "./catalog/BuiltInPromptCatalog.js";

export const EMPTY_TAGS = [];
export const EMPTY_USER_TAGS = [];
export const LOCAL_DATE_VARIABLE = "{local_date}";
const options = {
  en: BuiltInPromptCatalog,
};

export const getLocalePromptStore = (locale) => options[locale] || options.en;
