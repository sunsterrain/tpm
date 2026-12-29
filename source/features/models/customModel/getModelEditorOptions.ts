import type { Translate } from "../../../shared/types";
export function getModelEditorOptions({ translate }: { translate: Translate }) {
  const items = [
    {
      id: "input-manually",
      title: translate("Create Manually"),
    },
    {
      id: "import-json",
      title: translate("Import JSON"),
    },
    {
      id: "import-openrouter",
      title: translate("Import OpenRouter"),
    },
  ];
  const parameterDefinitions = [
    {
      id: "temperature",
      title: translate("Temperature"),
      description: translate(
        "Controls randomness in model responses (0.0 = deterministic, 2.0 = very random)",
      ),
    },
    {
      id: "presencePenalty",
      title: translate("Presence Penalty"),
      description: translate(
        "Reduces likelihood of repeating topics already mentioned in the conversation",
      ),
    },
    {
      id: "frequencyPenalty",
      title: translate("Frequency Penalty"),
      description: translate("Reduces likelihood of repeating the same words or phrases"),
    },
    {
      id: "topP",
      title: translate("Top P"),
      description: translate(
        "Nucleus sampling parameter that controls diversity by considering only tokens with cumulative probability up to P",
      ),
    },
    {
      id: "topK",
      title: translate("Top K"),
      description: translate("Limits the model to consider only the K most likely next tokens"),
    },
    {
      id: "maxTokens",
      title: translate("Max Tokens"),
      description: translate(
        "Maximum number of tokens the model can generate in a single response",
      ),
    },
    {
      id: "safetySettings",
      title: translate("Safety Settings"),
      description: translate("Content filtering and safety configuration options"),
    },
    {
      id: "promptCachingEnabled",
      title: translate("Prompt Caching"),
      description: translate(
        "Enables caching of prompts to improve response speed for repeated queries",
      ),
    },
    {
      id: "reasoningEffort",
      title: translate("Reasoning Effort"),
      description: translate(
        "Controls the depth of reasoning and analysis the model applies to complex problems",
      ),
    },
  ];
  return {
    items,
    parameterDefinitions,
  };
}
