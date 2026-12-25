export const hasPlanFeature = (featureName, licensePayload) =>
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
  })[licensePayload?.payload?.plan]?.includes(featureName);
