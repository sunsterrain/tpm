const SupportedLocaleCatalog = [
  {
    locale: "en",
    name: "English",
    nativeName: "English",
  },
  {
    locale: "de",
    name: "German",
    nativeName: "Deutsch",
  },
  {
    locale: "dx",
    hidden: true,
    name: "German",
    nativeName: "Deutsch",
  },
  {
    locale: "zh-CN",
    name: "Mandarin",
    nativeName: "简体中文",
  },
  {
    locale: "vi",
    name: "Vietnamese",
    nativeName: "Tiếng Việt",
  },
  {
    locale: "el",
    name: "Greek",
    nativeName: "Ελληνικά",
  },
  {
    locale: "fr",
    name: "French",
    nativeName: "Français",
  },
  {
    locale: "it",
    name: "Italian",
    nativeName: "Italiano",
  },
  {
    locale: "ru",
    name: "Russian",
    nativeName: "Русский",
  },
  {
    locale: "uk",
    name: "Ukrainian",
    nativeName: "Українська",
  },
  {
    locale: "es",
    name: "Spanish",
    nativeName: "Español",
  },
  {
    locale: "pt",
    name: "Portuguese",
    nativeName: "Português",
  },
  {
    locale: "lb",
    name: "Luxembourgish",
    nativeName: "Lëtzebuergesch",
  },
  {
    locale: "nl",
    name: "Dutch",
    nativeName: "Nederlands",
  },
  {
    locale: "ar",
    name: "Arabic",
    nativeName: "العربية",
  },
  {
    locale: "ja",
    name: "Japanese",
    nativeName: "日本語",
  },
];

export const SupportedLocaleCatalogApi = {
  ...SupportedLocaleCatalog,
  default: SupportedLocaleCatalog,
};

export const localeNativeNames = Object.fromEntries(
  SupportedLocaleCatalog.map(({ locale, nativeName }) => [locale, nativeName]),
);

export default SupportedLocaleCatalog;
