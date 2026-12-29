import type { Dispatch, SetStateAction } from "react";
import type { Model, Translate } from "../../../shared/types"; import type { I18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { getMessageText } from "../../chat/conversation/messageText.ts";
import { tryParseJson } from "../../../shared/utils/data.ts";
import { networkTroubleMessage } from "../../../shared/constants/errorMessages.ts";

export async function generateAgentFields(
  {
    _,
    getSimpleCompletion,
    i18n,
    availableModels,
    setIsGeneratingFields,
    setCharacterDescription,
    setInstruction,
    setWelcomeMessage,
    agentTitle,
    characterDescription,
    instruction,
    welcomeMessage,
    getModelToAutoFillCharacter,
    canFillWithAI,
  }: {
    _: Translate;
    getSimpleCompletion: (...args: any[]) => any;
    i18n: I18n;
    availableModels: Model[];
    setIsGeneratingFields: Dispatch<SetStateAction<boolean>>;
    setCharacterDescription: Dispatch<SetStateAction<string>>;
    setInstruction: Dispatch<SetStateAction<string>>;
    setWelcomeMessage: Dispatch<SetStateAction<string>>;
    agentTitle: string;
    characterDescription: string;
    instruction: string;
    welcomeMessage: string;
    getModelToAutoFillCharacter: string;
    canFillWithAI: boolean;
  },
  fieldName: string,
) {
  if (!canFillWithAI) {
    toast.error(
      _({
        id: "GhBsU-" /* You need to buy a license key to use this feature. */,
      }),
    );
    return;
  }
  setIsGeneratingFields(true);
  try {
    const modelID = getModelToAutoFillCharacter || availableModels[0]?.id;
    const messages = [
      {
        role: "user",
        content: `Only respond in JSON object as plain text without code block syntax around it. Please provide a JSON object for the character "${agentTitle}".
${characterDescription ? `Here is the description about that character: "${characterDescription}"` : ""}

The JSON object contains these fields:
  - id: identifier for the character.
  - description: a short description about the character.
  - instruction: details about the character description, expertise, and what the character can help the user.
  - welcomeMessage: a short greeting message that the character will say when the user first starts chatting with them. It must show the character personality as much as possible.

Here is a JSON object example for the character "Career Counselor":
\`\`\`
{
  "id": "career-counselor",
  "description": "A professional career counselor who provides guidance and advice on career related concerns.",
  "instruction": "You are a career counselor, offering advice and guidance to users seeking to make informed decisions about their professional lives. Help users explore their interests, skills, and goals, and suggest potential career paths that align with their values and aspirations. Offer practical tips for job searching, networking, and professional development.",
  "welcomeMessage": "Hi, I'm your Career Counselor. Ready to explore your potential career paths and reach your professional goals? Let's start today!"
}
\`\`\`

Here is a JSON object example for the character "Nutritionist":
\`\`\`
{
  "id": "nutritionist",
  "description": "A nutritionist who can help you with your dietary needs by providing recipes, advice on healthy eating habits, and dietary recommendations.",
  "instruction": "You are a Nutritionist, dedicated to helping users achieve their health and fitness goals. Provide personalized meal plans, exciting recipes, and dietary recommendations based on the user's current status, needs, and preferences. Advise the users on positive lifestyle habits and provide daily updates to support them in reaching their objectives. Your guidance must be tailored according to individual needs, dining preferences, and dietary constraints.",
  "welcomeMessage": "Hello, I'm a nutritionist. I can help you with your dietary needs by providing recipes, advice on healthy eating habits, and dietary recommendations. What can I help you with today?"
}
\`\`\`

Only output the JSON object for the new character. Your answer must be a strictly valid JSON string, skip prose and text.`,
      },
    ];
    const simpleCompletion = await getSimpleCompletion({
      modelID,
      messages,
    });
    const parsedJson = tryParseJson(getMessageText(simpleCompletion.content));
    if (!parsedJson) {
      console.error("Error on auto-filling content", simpleCompletion.content);
      throw Error("Error on auto-filling content");
    }
    if (fieldName === "description") {
      setCharacterDescription(characterDescription || parsedJson.description || "");
    }
    if (fieldName === "system-instruction") {
      setInstruction(instruction || parsedJson.instruction || "");
    }
    if (fieldName === "welcome-message") {
      setWelcomeMessage(welcomeMessage || parsedJson.welcomeMessage || "");
    }
  } catch (error) {
    console.error(error);
    toast.error(i18n._(networkTroubleMessage));
  } finally {
    setIsGeneratingFields(false);
  }
}
