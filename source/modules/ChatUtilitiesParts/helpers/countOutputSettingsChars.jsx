let items5 = [
  "outputTone",
  "outputLanguage",
  "outputStyle",
  "outputFormat",
  "outputCustomInstructions",
];
export function pickOutputSettings(value2) {
  let record = Object.fromEntries(
    items5
      .map((item) => [item, value2?.[item]])
      .filter(([, text]) => "string" == typeof text && text.trim()),
  );
  return Object.keys(record).length ? record : null;
}
export function countOutputSettingsChars(value2) {
  return Object.values(pickOutputSettings(value2) || {}).reduce(
    (accumulator, item) => accumulator + item.trim().length,
    0,
  );
}
