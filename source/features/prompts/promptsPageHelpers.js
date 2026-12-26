import BuiltInPromptCatalog from "./catalog/BuiltInPromptCatalog.js";

export const EMPTY_TAGS = [];
export const EMPTY_USER_TAGS = [];
export const LOCAL_DATE_VARIABLE = "{local_date}";
const PROMPTS_BY_LOCALE = {
  en: BuiltInPromptCatalog,
};

export const getLocalePromptStore = (locale) => PROMPTS_BY_LOCALE[locale] || PROMPTS_BY_LOCALE.en;
