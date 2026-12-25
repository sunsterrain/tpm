import "../../ChatUtilities.jsx";
import "../../Models.jsx";
import "../../providers/GeminiRequestAdapter.jsx";
import "../CustomModelEditorHandlers/probeModelCapabilities.jsx";
import "../CustomModelEditorHandlers/importModelJson.jsx";
import "../CustomModelEditorHandlers/saveCustomModel.jsx";
export function runCustomModelEditorPart({ _ }) {
  const items = [
    {
      id: "input-manually",
      title: _({
        id: "bGJCGb" /* Create Manually */,
      }),
    },
    {
      id: "import-json",
      title: _({
        id: "v7TiAd" /* Import JSON */,
      }),
    },
    {
      id: "import-openrouter",
      title: _({
        id: "t5rMyT" /* Import OpenRouter */,
      }),
    },
  ];
  const parameterDefinitions = [
    {
      id: "temperature",
      title: _({
        id: "oE-H8K" /* Temperature */,
      }),
      description: _({
        id: "XY7Qpk" /* Controls randomness in model responses (0.0 = deterministic, 2.0 = very random) */,
      }),
    },
    {
      id: "presencePenalty",
      title: _({
        id: "vfTpEm" /* Presence Penalty */,
      }),
      description: _({
        id: "P8FHon" /* Reduces likelihood of repeating topics already mentioned in the conversation */,
      }),
    },
    {
      id: "frequencyPenalty",
      title: _({
        id: "G3pgNf" /* Frequency Penalty */,
      }),
      description: _({
        id: "mIXXUw" /* Reduces likelihood of repeating the same words or phrases */,
      }),
    },
    {
      id: "topP",
      title: _({
        id: "rgdNYz" /* Top P */,
      }),
      description: _({
        id: "Xw7wxh" /* Nucleus sampling parameter that controls diversity by considering only tokens with cumulat... */,
      }),
    },
    {
      id: "topK",
      title: _({
        id: "SycrMt" /* Top K */,
      }),
      description: _({
        id: "hbmWOb" /* Limits the model to consider only the K most likely next tokens */,
      }),
    },
    {
      id: "maxTokens",
      title: _({
        id: "5AmFsu" /* Max Tokens */,
      }),
      description: _({
        id: "MgzakY" /* Maximum number of tokens the model can generate in a single response */,
      }),
    },
    {
      id: "safetySettings",
      title: _({
        id: "6DACOI" /* Safety Settings */,
      }),
      description: _({
        id: "gnm6DR" /* Content filtering and safety configuration options */,
      }),
    },
    {
      id: "promptCachingEnabled",
      title: _({
        id: "7x8YqS" /* Prompt Caching */,
      }),
      description: _({
        id: "BJglc3" /* Enables caching of prompts to improve response speed for repeated queries */,
      }),
    },
    {
      id: "reasoningEffort",
      title: _({
        id: "UTt_Ta" /* Reasoning Effort */,
      }),
      description: _({
        id: "HjGHsZ" /* Controls the depth of reasoning and analysis the model applies to complex problems */,
      }),
    },
  ];
  return {
    items,
    items2: parameterDefinitions,
  };
}
