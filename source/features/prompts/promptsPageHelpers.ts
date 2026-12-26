import BuiltInPromptCatalog from "./catalog/BuiltInPromptCatalog.ts";

export const EMPTY_TAGS: any[] = [];
export const EMPTY_USER_TAGS: any[] = [];
export const LOCAL_DATE_VARIABLE = "{local_date}";
const PROMPTS_BY_LOCALE: Record<string, any> = {
  en: BuiltInPromptCatalog,
};

export const getLocalePromptStore = (locale: string) =>
  PROMPTS_BY_LOCALE[locale] || PROMPTS_BY_LOCALE.en;
