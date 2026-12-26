import type { Model } from "../../shared/types";
// The label and value rows at the top of a model's details; optional facts are left out when unset.
export function listModelFacts(modelInfo: any, translate: (...args: any[]) => any) {
  return [
    {
      label: translate({
        id: "IzB3v0" /* Model ID */,
      }),
      value: modelInfo.modelID,
    },
    {
      label: translate({
        id: "aemBRq" /* Provider */,
      }),
      value:
        modelInfo.source ||
        translate({
          id: "8Tg_JR" /* Custom */,
        }),
    },
    {
      label: translate({
        id: "KVpqIC" /* Context length */,
      }),
      value: modelInfo.contextLength ? modelInfo.contextLength.toLocaleString() : "?",
    },
    {
      label: translate({
        id: "FWZpK9" /* API type */,
      }),
      value: modelInfo.apiType,
    },
    ...(modelInfo.releaseDate
      ? [
          {
            label: translate({
              id: "-yA1gj" /* Release date */,
            }),
            value: modelInfo.releaseDate,
          },
        ]
      : []),
    ...(modelInfo.knowledgeCutoffDate
      ? [
          {
            label: translate({
              id: "t1kI6Z" /* Knowledge cutoff */,
            }),
            value: modelInfo.knowledgeCutoffDate,
          },
        ]
      : []),
    ...(modelInfo.endpoint && !modelInfo.system
      ? [
          {
            label: translate({
              id: "RrAETR" /* API endpoint */,
            }),
            value: modelInfo.endpoint,
          },
        ]
      : []),
  ];
}
