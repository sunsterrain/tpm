export const defaultSystemPrompt =
  "You are a helpful AI assistant. Today is {local_date}, local time is {local_time}.";

export const chatTitlePrompt =
  "Generate a short and relevant title for this chat based on the user message. You must strictly answer with only the title, no other text is allowed. If the chat messages are not sufficient to understand the context, use the first few words of the user message as the title.";

export const buildTrainingFilesPrompt = (props) =>
  props
    .map((prop) =>
      [
        "",
        `<TRAINING_FILE name="${prop.metadata?.name}">`,
        prop.text,
        "</TRAINING_FILE>\n",
      ].join("\n"),
    )
    .join("\n");

export const buildUserProfilePrompt = (props) => `
<USER_PROFILE name="${props?.name}">
<DESCRIPTION>
This is the profile of the current user you are talking with. Use the information in this profile to personalize the conversation where needed.
</DESCRIPTION>
<PROFILE_DETAILS>
${props.information || "(Empty)"}
</PROFILE_DETAILS>
<RESPONSE_INSTRUCTION>
${props.customInstruction || "(Empty)"}
</RESPONSE_INSTRUCTION>
</USER_PROFILE>
`;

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

export function getOutputCustomInstructions(chatParams) {
  const outputCustomInstructions = chatParams?.outputCustomInstructions;
  return typeof outputCustomInstructions == "string"
    ? outputCustomInstructions.trim()
    : "";
}
