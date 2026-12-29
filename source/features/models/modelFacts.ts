import type { Model, Translate } from "../../shared/types";
// The label and value rows at the top of a model's details; optional facts are left out when unset.
export function listModelFacts(modelInfo: Model, translate: Translate) {
  return [
    {
      label: translate("Model ID"),
      value: modelInfo.modelID,
    },
    {
      label: translate("Provider"),
      value: modelInfo.source || translate("Custom"),
    },
    {
      label: translate("Context length"),
      value: modelInfo.contextLength ? modelInfo.contextLength.toLocaleString() : "?",
    },
    {
      label: translate("API type"),
      value: modelInfo.apiType,
    },
    ...(modelInfo.releaseDate
      ? [
          {
            label: translate("Release date"),
            value: modelInfo.releaseDate,
          },
        ]
      : []),
    ...(modelInfo.knowledgeCutoffDate
      ? [
          {
            label: translate("Knowledge cutoff"),
            value: modelInfo.knowledgeCutoffDate,
          },
        ]
      : []),
    ...(modelInfo.endpoint && !modelInfo.system
      ? [
          {
            label: translate("API endpoint"),
            value: modelInfo.endpoint,
          },
        ]
      : []),
  ];
}
