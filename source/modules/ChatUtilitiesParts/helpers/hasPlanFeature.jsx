export let hasPlanFeature = (value2, value3) =>
  ({
    basic: [
      "share",
      "premiumCharacters",
      "fillContentWithAI",
      "uploadDocuments",
    ],
    standard: [
      "share",
      "premiumCharacters",
      "fillContentWithAI",
      "uploadDocuments",
    ],
    extended: [
      "share",
      "premiumCharacters",
      "fillContentWithAI",
      "textToSpeech",
      "webSearch",
      "uploadDocuments",
      "vision",
    ],
    premium: [
      "project",
      "artifacts",
      "canvas",
      "share",
      "premiumCharacters",
      "fillContentWithAI",
      "textToSpeech",
      "webSearch",
      "unlimitedPlugins",
      "uploadDocuments",
      "vision",
    ],
  })[value3?.payload?.plan]?.includes(value2);
