const OUTPUT_SETTING_KEYS = [
  "outputTone",
  "outputLanguage",
  "outputStyle",
  "outputFormat",
  "outputCustomInstructions",
];
export function pickOutputSettings(activeModelParameters) {
  const filledSettings = Object.fromEntries(
    OUTPUT_SETTING_KEYS.map((item) => [
      item,
      activeModelParameters?.[item],
    ]).filter(([, text]) => typeof text == "string" && text.trim()),
  );
  return Object.keys(filledSettings).length ? filledSettings : null;
}
export function countOutputSettingsChars(activeModelParameters) {
  return Object.values(pickOutputSettings(activeModelParameters) || {}).reduce(
    (accumulator, outputSetting) => accumulator + outputSetting.trim().length,
    0,
  );
}
