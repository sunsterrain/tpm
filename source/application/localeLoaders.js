import dynamic from "next/dynamic";
import { registerLocaleMessages } from "./appProvidersHelpers.js";

export const localeLoaders = {
  de: dynamic(
    () =>
      import("../i18n/messages/GermanFormalTranslations.js")
        .then((module) => module.GermanFormalTranslationsApi)
        .then(registerLocaleMessages("de")),
    {},
  ),
  dx: dynamic(
    () =>
      import("../i18n/messages/GermanInformalTranslations.js")
        .then((module) => module.GermanInformalTranslationsApi)
        .then(registerLocaleMessages("dx")),
    {},
  ),
  "zh-CN": dynamic(
    () =>
      import("../i18n/messages/SimplifiedChineseTranslations.js")
        .then((module) => module.SimplifiedChineseTranslationsApi)
        .then(registerLocaleMessages("zh-CN")),
    {},
  ),
  vi: dynamic(
    () =>
      import("../i18n/messages/VietnameseTranslations.js")
        .then((module) => module.VietnameseTranslationsApi)
        .then(registerLocaleMessages("vi")),
    {},
  ),
  el: dynamic(
    () =>
      import("../i18n/messages/GreekTranslations.js")
        .then((module) => module.GreekTranslationsApi)
        .then(registerLocaleMessages("el")),
    {},
  ),
  fr: dynamic(
    () =>
      import("../i18n/messages/FrenchTranslations.js")
        .then((module) => module.FrenchTranslationsApi)
        .then(registerLocaleMessages("fr")),
    {},
  ),
  it: dynamic(
    () =>
      import("../i18n/messages/ItalianTranslations.js")
        .then((module) => module.ItalianTranslationsApi)
        .then(registerLocaleMessages("it")),
    {},
  ),
  ru: dynamic(
    () =>
      import("../i18n/messages/RussianTranslations.js")
        .then((module) => module.RussianTranslationsApi)
        .then(registerLocaleMessages("ru")),
    {},
  ),
  uk: dynamic(
    () =>
      import("../i18n/messages/UkrainianTranslations.js")
        .then((module) => module.UkrainianTranslationsApi)
        .then(registerLocaleMessages("uk")),
    {},
  ),
  es: dynamic(
    () =>
      import("../i18n/messages/SpanishTranslations.js")
        .then((module) => module.SpanishTranslationsApi)
        .then(registerLocaleMessages("es")),
    {},
  ),
  pt: dynamic(
    () =>
      import("../i18n/messages/PortugueseTranslations.js")
        .then((module) => module.PortugueseTranslationsApi)
        .then(registerLocaleMessages("pt")),
    {},
  ),
  lb: dynamic(
    () =>
      import("../i18n/messages/LuxembourgishTranslations.js")
        .then((module) => module.LuxembourgishTranslationsApi)
        .then(registerLocaleMessages("lb")),
    {},
  ),
  nl: dynamic(
    () =>
      import("../i18n/messages/DutchTranslations.js")
        .then((module) => module.DutchTranslationsApi)
        .then(registerLocaleMessages("nl")),
    {},
  ),
  ar: dynamic(
    () =>
      import("../i18n/messages/ArabicTranslations.js")
        .then((module) => module.ArabicTranslationsApi)
        .then(registerLocaleMessages("ar")),
    {},
  ),
  ja: dynamic(
    () =>
      import("../i18n/messages/JapaneseTranslations.js")
        .then((module) => module.JapaneseTranslationsApi)
        .then(registerLocaleMessages("ja")),
    {},
  ),
};
