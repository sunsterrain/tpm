import dynamic from "next/dynamic";
import { registerLocaleMessages } from "./appProvidersHelpers.ts";

export const localeLoaders: Record<string, any> = {
  de: dynamic(
    () =>
      import("../i18n/messages/GermanFormalTranslations.ts")
        .then((module) => module.GermanFormalTranslationsApi)
        .then(registerLocaleMessages("de")),
    {},
  ),
  dx: dynamic(
    () =>
      import("../i18n/messages/GermanInformalTranslations.ts")
        .then((module) => module.GermanInformalTranslationsApi)
        .then(registerLocaleMessages("dx")),
    {},
  ),
  "zh-CN": dynamic(
    () =>
      import("../i18n/messages/SimplifiedChineseTranslations.ts")
        .then((module) => module.SimplifiedChineseTranslationsApi)
        .then(registerLocaleMessages("zh-CN")),
    {},
  ),
  vi: dynamic(
    () =>
      import("../i18n/messages/VietnameseTranslations.ts")
        .then((module) => module.VietnameseTranslationsApi)
        .then(registerLocaleMessages("vi")),
    {},
  ),
  el: dynamic(
    () =>
      import("../i18n/messages/GreekTranslations.ts")
        .then((module) => module.GreekTranslationsApi)
        .then(registerLocaleMessages("el")),
    {},
  ),
  fr: dynamic(
    () =>
      import("../i18n/messages/FrenchTranslations.ts")
        .then((module) => module.FrenchTranslationsApi)
        .then(registerLocaleMessages("fr")),
    {},
  ),
  it: dynamic(
    () =>
      import("../i18n/messages/ItalianTranslations.ts")
        .then((module) => module.ItalianTranslationsApi)
        .then(registerLocaleMessages("it")),
    {},
  ),
  ru: dynamic(
    () =>
      import("../i18n/messages/RussianTranslations.ts")
        .then((module) => module.RussianTranslationsApi)
        .then(registerLocaleMessages("ru")),
    {},
  ),
  uk: dynamic(
    () =>
      import("../i18n/messages/UkrainianTranslations.ts")
        .then((module) => module.UkrainianTranslationsApi)
        .then(registerLocaleMessages("uk")),
    {},
  ),
  es: dynamic(
    () =>
      import("../i18n/messages/SpanishTranslations.ts")
        .then((module) => module.SpanishTranslationsApi)
        .then(registerLocaleMessages("es")),
    {},
  ),
  pt: dynamic(
    () =>
      import("../i18n/messages/PortugueseTranslations.ts")
        .then((module) => module.PortugueseTranslationsApi)
        .then(registerLocaleMessages("pt")),
    {},
  ),
  lb: dynamic(
    () =>
      import("../i18n/messages/LuxembourgishTranslations.ts")
        .then((module) => module.LuxembourgishTranslationsApi)
        .then(registerLocaleMessages("lb")),
    {},
  ),
  nl: dynamic(
    () =>
      import("../i18n/messages/DutchTranslations.ts")
        .then((module) => module.DutchTranslationsApi)
        .then(registerLocaleMessages("nl")),
    {},
  ),
  ar: dynamic(
    () =>
      import("../i18n/messages/ArabicTranslations.ts")
        .then((module) => module.ArabicTranslationsApi)
        .then(registerLocaleMessages("ar")),
    {},
  ),
  ja: dynamic(
    () =>
      import("../i18n/messages/JapaneseTranslations.ts")
        .then((module) => module.JapaneseTranslationsApi)
        .then(registerLocaleMessages("ja")),
    {},
  ),
};
