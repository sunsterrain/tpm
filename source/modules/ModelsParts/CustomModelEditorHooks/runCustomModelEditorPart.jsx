import "react";
import "../../ChatUtilities.jsx";
import "../../Models.jsx";
import "../../providers/GeminiRequestAdapter.jsx";
import "../CustomModelEditorHandlers/customModelEditorHandler.jsx";
import "../CustomModelEditorHandlers/customModelEditorHandler2.jsx";
import "../CustomModelEditorHandlers/customModelEditorHandler3.jsx";
export function runCustomModelEditorPart({ _ }) {
  let items = [
    {
      id: "input-manually",
      title: _({
        id: "bGJCGb",
      }),
    },
    {
      id: "import-json",
      title: _({
        id: "v7TiAd",
      }),
    },
    {
      id: "import-openrouter",
      title: _({
        id: "t5rMyT",
      }),
    },
  ];
  let items2 = [
    {
      id: "temperature",
      title: _({
        id: "oE-H8K",
      }),
      description: _({
        id: "XY7Qpk",
      }),
    },
    {
      id: "presencePenalty",
      title: _({
        id: "vfTpEm",
      }),
      description: _({
        id: "P8FHon",
      }),
    },
    {
      id: "frequencyPenalty",
      title: _({
        id: "G3pgNf",
      }),
      description: _({
        id: "mIXXUw",
      }),
    },
    {
      id: "topP",
      title: _({
        id: "rgdNYz",
      }),
      description: _({
        id: "Xw7wxh",
      }),
    },
    {
      id: "topK",
      title: _({
        id: "SycrMt",
      }),
      description: _({
        id: "hbmWOb",
      }),
    },
    {
      id: "maxTokens",
      title: _({
        id: "5AmFsu",
      }),
      description: _({
        id: "MgzakY",
      }),
    },
    {
      id: "safetySettings",
      title: _({
        id: "6DACOI",
      }),
      description: _({
        id: "gnm6DR",
      }),
    },
    {
      id: "promptCachingEnabled",
      title: _({
        id: "7x8YqS",
      }),
      description: _({
        id: "BJglc3",
      }),
    },
    {
      id: "reasoningEffort",
      title: _({
        id: "UTt_Ta",
      }),
      description: _({
        id: "HjGHsZ",
      }),
    },
  ];
  return {
    items,
    items2,
  };
}
