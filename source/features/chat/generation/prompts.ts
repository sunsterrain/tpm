import type { UserProfile } from "../../../shared/types";
import type { ContentPart, ModelParameters } from "../../../shared/types";
export const defaultSystemPrompt =
  "You are a helpful AI assistant. Today is {local_date}, local time is {local_time}.";

export const chatTitlePrompt =
  "Generate a short and relevant title for this chat based on the user message. You must strictly answer with only the title, no other text is allowed. If the chat messages are not sufficient to understand the context, use the first few words of the user message as the title.";

export const buildTrainingFilesPrompt = (trainingFiles: unknown[]) =>
  trainingFiles
    .map((prop: any) =>
      ["", `<TRAINING_FILE name="${prop.metadata?.name}">`, prop.text, "</TRAINING_FILE>\n"].join(
        "\n",
      ),
    )
    .join("\n");

export const buildUserProfilePrompt = (userProfile: UserProfile) => `
<USER_PROFILE name="${userProfile?.name}">
<DESCRIPTION>
This is the profile of the current user you are talking with. Use the information in this profile to personalize the conversation where needed.
</DESCRIPTION>
<PROFILE_DETAILS>
${userProfile.information || "(Empty)"}
</PROFILE_DETAILS>
<RESPONSE_INSTRUCTION>
${userProfile.customInstruction || "(Empty)"}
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

export function pickOutputSettings(activeModelParameters: any) {
  const filledSettings = Object.fromEntries(
    OUTPUT_SETTING_KEYS.map((item) => [item, activeModelParameters?.[item]]).filter(
      ([, text]) => typeof text == "string" && text.trim(),
    ),
  );
  return Object.keys(filledSettings).length ? filledSettings : null;
}

export function countOutputSettingsChars(activeModelParameters: Record<string, any>): any {
  return Object.values(pickOutputSettings(activeModelParameters) || {}).reduce(
    (accumulator, outputSetting: any) => accumulator + outputSetting.trim().length,
    0,
  );
}

export function getOutputCustomInstructions(chatParams: any) {
  const outputCustomInstructions = chatParams?.outputCustomInstructions;
  return typeof outputCustomInstructions == "string" ? outputCustomInstructions.trim() : "";
}
