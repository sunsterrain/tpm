import dynamic from "next/dynamic";
import { registerLocaleMessages } from "../AppProviders.jsx";
export const localeLoaders = {
  de: dynamic(
    () =>
      import("../locales/GermanFormalTranslations.jsx")
        .then((module) => module.GermanFormalTranslationsApi)
        .then(registerLocaleMessages("de")),
    {},
  ),
  dx: dynamic(
    () =>
      import("../locales/GermanInformalTranslations.jsx")
        .then((module) => module.GermanInformalTranslationsApi)
        .then(registerLocaleMessages("dx")),
    {},
  ),
  "zh-CN": dynamic(
    () =>
      import("../locales/SimplifiedChineseTranslations.jsx")
        .then((module) => module.SimplifiedChineseTranslationsApi)
        .then(registerLocaleMessages("zh-CN")),
    {},
  ),
  vi: dynamic(
    () =>
      import("../locales/VietnameseTranslations.jsx")
        .then((module) => module.VietnameseTranslationsApi)
        .then(registerLocaleMessages("vi")),
    {},
  ),
  el: dynamic(
    () =>
      import("../locales/GreekTranslations.jsx")
        .then((module) => module.GreekTranslationsApi)
        .then(registerLocaleMessages("el")),
    {},
  ),
  fr: dynamic(
    () =>
      import("../locales/FrenchTranslations.jsx")
        .then((module) => module.FrenchTranslationsApi)
        .then(registerLocaleMessages("fr")),
    {},
  ),
  it: dynamic(
    () =>
      import("../locales/ItalianTranslations.jsx")
        .then((module) => module.ItalianTranslationsApi)
        .then(registerLocaleMessages("it")),
    {},
  ),
  ru: dynamic(
    () =>
      import("../locales/RussianTranslations.jsx")
        .then((module) => module.RussianTranslationsApi)
        .then(registerLocaleMessages("ru")),
    {},
  ),
  uk: dynamic(
    () =>
      import("../locales/UkrainianTranslations.jsx")
        .then((module) => module.UkrainianTranslationsApi)
        .then(registerLocaleMessages("uk")),
    {},
  ),
  es: dynamic(
    () =>
      import("../locales/SpanishTranslations.jsx")
        .then((module) => module.SpanishTranslationsApi)
        .then(registerLocaleMessages("es")),
    {},
  ),
  pt: dynamic(
    () =>
      import("../locales/PortugueseTranslations.jsx")
        .then((module) => module.PortugueseTranslationsApi)
        .then(registerLocaleMessages("pt")),
    {},
  ),
  lb: dynamic(
    () =>
      import("../locales/LuxembourgishTranslations.jsx")
        .then((module) => module.LuxembourgishTranslationsApi)
        .then(registerLocaleMessages("lb")),
    {},
  ),
  nl: dynamic(
    () =>
      import("../locales/DutchTranslations.jsx")
        .then((module) => module.DutchTranslationsApi)
        .then(registerLocaleMessages("nl")),
    {},
  ),
  ar: dynamic(
    () =>
      import("../locales/ArabicTranslations.jsx")
        .then((module) => module.ArabicTranslationsApi)
        .then(registerLocaleMessages("ar")),
    {},
  ),
  ja: dynamic(
    () =>
      import("../locales/JapaneseTranslations.jsx")
        .then((module) => module.JapaneseTranslationsApi)
        .then(registerLocaleMessages("ja")),
    {},
  ),
};
