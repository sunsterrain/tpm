import * as NextDynamic from "next/dynamic";
import { registerLocaleMessages } from "../AppProviders.jsx";
export function createLocaleLoaders() {
  return {
    de: (0, NextDynamic.default)(
      () =>
        import("../locales/GermanFormalTranslations.jsx")
          .then((m) => m.GermanFormalTranslationsApi)
          .then(registerLocaleMessages("de")),
      {
        loadableGenerated: {
          modules: [768811],
        },
      },
    ),
    dx: (0, NextDynamic.default)(
      () =>
        import("../locales/GermanInformalTranslations.jsx")
          .then((m) => m.GermanInformalTranslationsApi)
          .then(registerLocaleMessages("dx")),
      {
        loadableGenerated: {
          modules: [495294],
        },
      },
    ),
    "zh-CN": (0, NextDynamic.default)(
      () =>
        import("../locales/SimplifiedChineseTranslations.jsx")
          .then((m) => m.SimplifiedChineseTranslationsApi)
          .then(registerLocaleMessages("zh-CN")),
      {
        loadableGenerated: {
          modules: [54930],
        },
      },
    ),
    vi: (0, NextDynamic.default)(
      () =>
        import("../locales/VietnameseTranslations.jsx")
          .then((m) => m.VietnameseTranslationsApi)
          .then(registerLocaleMessages("vi")),
      {
        loadableGenerated: {
          modules: [605155],
        },
      },
    ),
    el: (0, NextDynamic.default)(
      () =>
        import("../locales/GreekTranslations.jsx")
          .then((m) => m.GreekTranslationsApi)
          .then(registerLocaleMessages("el")),
      {
        loadableGenerated: {
          modules: [861947],
        },
      },
    ),
    fr: (0, NextDynamic.default)(
      () =>
        import("../locales/FrenchTranslations.jsx")
          .then((m) => m.FrenchTranslationsApi)
          .then(registerLocaleMessages("fr")),
      {
        loadableGenerated: {
          modules: [296409],
        },
      },
    ),
    it: (0, NextDynamic.default)(
      () =>
        import("../locales/ItalianTranslations.jsx")
          .then((m) => m.ItalianTranslationsApi)
          .then(registerLocaleMessages("it")),
      {
        loadableGenerated: {
          modules: [682933],
        },
      },
    ),
    ru: (0, NextDynamic.default)(
      () =>
        import("../locales/RussianTranslations.jsx")
          .then((m) => m.RussianTranslationsApi)
          .then(registerLocaleMessages("ru")),
      {
        loadableGenerated: {
          modules: [537207],
        },
      },
    ),
    uk: (0, NextDynamic.default)(
      () =>
        import("../locales/UkrainianTranslations.jsx")
          .then((m) => m.UkrainianTranslationsApi)
          .then(registerLocaleMessages("uk")),
      {
        loadableGenerated: {
          modules: [965814],
        },
      },
    ),
    es: (0, NextDynamic.default)(
      () =>
        import("../locales/SpanishTranslations.jsx")
          .then((m) => m.SpanishTranslationsApi)
          .then(registerLocaleMessages("es")),
      {
        loadableGenerated: {
          modules: [698291],
        },
      },
    ),
    pt: (0, NextDynamic.default)(
      () =>
        import("../locales/PortugueseTranslations.jsx")
          .then((m) => m.PortugueseTranslationsApi)
          .then(registerLocaleMessages("pt")),
      {
        loadableGenerated: {
          modules: [308971],
        },
      },
    ),
    lb: (0, NextDynamic.default)(
      () =>
        import("../locales/LuxembourgishTranslations.jsx")
          .then((m) => m.LuxembourgishTranslationsApi)
          .then(registerLocaleMessages("lb")),
      {
        loadableGenerated: {
          modules: [721054],
        },
      },
    ),
    nl: (0, NextDynamic.default)(
      () =>
        import("../locales/DutchTranslations.jsx")
          .then((m) => m.DutchTranslationsApi)
          .then(registerLocaleMessages("nl")),
      {
        loadableGenerated: {
          modules: [755509],
        },
      },
    ),
    ar: (0, NextDynamic.default)(
      () =>
        import("../locales/ArabicTranslations.jsx")
          .then((m) => m.ArabicTranslationsApi)
          .then(registerLocaleMessages("ar")),
      {
        loadableGenerated: {
          modules: [799168],
        },
      },
    ),
    ja: (0, NextDynamic.default)(
      () =>
        import("../locales/JapaneseTranslations.jsx")
          .then((m) => m.JapaneseTranslationsApi)
          .then(registerLocaleMessages("ja")),
      {
        loadableGenerated: {
          modules: [956247],
        },
      },
    ),
  };
}
