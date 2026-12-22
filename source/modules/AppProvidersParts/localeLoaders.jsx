import dynamic from "next/dynamic";
import { registerLocaleMessages } from "../AppProviders.jsx";
export function createLocaleLoaders() {
  return {
    de: dynamic(
      () =>
        import("../locales/GermanFormalTranslations.jsx")
          .then((result) => result.GermanFormalTranslationsApi)
          .then(registerLocaleMessages("de")),
      {},
    ),
    dx: dynamic(
      () =>
        import("../locales/GermanInformalTranslations.jsx")
          .then((result) => result.GermanInformalTranslationsApi)
          .then(registerLocaleMessages("dx")),
      {},
    ),
    "zh-CN": dynamic(
      () =>
        import("../locales/SimplifiedChineseTranslations.jsx")
          .then((result) => result.SimplifiedChineseTranslationsApi)
          .then(registerLocaleMessages("zh-CN")),
      {},
    ),
    vi: dynamic(
      () =>
        import("../locales/VietnameseTranslations.jsx")
          .then((result) => result.VietnameseTranslationsApi)
          .then(registerLocaleMessages("vi")),
      {},
    ),
    el: dynamic(
      () =>
        import("../locales/GreekTranslations.jsx")
          .then((result) => result.GreekTranslationsApi)
          .then(registerLocaleMessages("el")),
      {},
    ),
    fr: dynamic(
      () =>
        import("../locales/FrenchTranslations.jsx")
          .then((result) => result.FrenchTranslationsApi)
          .then(registerLocaleMessages("fr")),
      {},
    ),
    it: dynamic(
      () =>
        import("../locales/ItalianTranslations.jsx")
          .then((result) => result.ItalianTranslationsApi)
          .then(registerLocaleMessages("it")),
      {},
    ),
    ru: dynamic(
      () =>
        import("../locales/RussianTranslations.jsx")
          .then((result) => result.RussianTranslationsApi)
          .then(registerLocaleMessages("ru")),
      {},
    ),
    uk: dynamic(
      () =>
        import("../locales/UkrainianTranslations.jsx")
          .then((result) => result.UkrainianTranslationsApi)
          .then(registerLocaleMessages("uk")),
      {},
    ),
    es: dynamic(
      () =>
        import("../locales/SpanishTranslations.jsx")
          .then((result) => result.SpanishTranslationsApi)
          .then(registerLocaleMessages("es")),
      {},
    ),
    pt: dynamic(
      () =>
        import("../locales/PortugueseTranslations.jsx")
          .then((result) => result.PortugueseTranslationsApi)
          .then(registerLocaleMessages("pt")),
      {},
    ),
    lb: dynamic(
      () =>
        import("../locales/LuxembourgishTranslations.jsx")
          .then((result) => result.LuxembourgishTranslationsApi)
          .then(registerLocaleMessages("lb")),
      {},
    ),
    nl: dynamic(
      () =>
        import("../locales/DutchTranslations.jsx")
          .then((result) => result.DutchTranslationsApi)
          .then(registerLocaleMessages("nl")),
      {},
    ),
    ar: dynamic(
      () =>
        import("../locales/ArabicTranslations.jsx")
          .then((result) => result.ArabicTranslationsApi)
          .then(registerLocaleMessages("ar")),
      {},
    ),
    ja: dynamic(
      () =>
        import("../locales/JapaneseTranslations.jsx")
          .then((result) => result.JapaneseTranslationsApi)
          .then(registerLocaleMessages("ja")),
      {},
    ),
  };
}
