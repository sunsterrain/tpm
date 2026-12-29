import type { Model } from "../../shared/types";
/** Models marked new that the user has neither installed nor dismissed. */
export const getNewModels = (models: Model[], dismissedModelIDs: string[]) =>
  models.filter((model) => model.new && !model.installed && !dismissedModelIDs.includes(model.id));

/** Drops IDs that no longer belong to a known model and keeps the order. */
export const keepKnownModelIDs = (modelIDs: string[], getModelInfo: (modelID: string) => Model | undefined) =>
  (Array.isArray(modelIDs) ? modelIDs : []).filter((modelID) => getModelInfo(modelID));

/** Puts the models that are not installed yet in front, without duplicates. */
export function installModelIDs(installedModelIDs: any, modelIDs: string[]) {
  const installed = installedModelIDs || [];
  const missing = modelIDs.filter((modelID: string) => !installed.includes(modelID));
  return missing.length ? [...missing, ...installed] : installed;
}

export const uninstallModelID = (installedModelIDs: string[], modelID: string) =>
  installedModelIDs.filter((installedID: string) => installedID !== modelID);

export const dismissModelID = (dismissedModelIDs: string[], modelID: string) =>
  Array.from(new Set([...(dismissedModelIDs || []), modelID]));

/** One model is saved as an ID, several as a list. */
export const toDefaultModel = (modelIDs: string[]) =>
  modelIDs.length === 1 ? modelIDs[0] : modelIDs;

export const getSelectedModels = (modelIDs: string[], getModelInfo: (modelID: string) => Model | undefined) =>
  (modelIDs || []).map((modelID: string) => getModelInfo(modelID)).filter(Boolean) as Model[];

/** Provider tools (web search, code execution) that every model supports. */
export function getSharedProviderTools(models: Model[]) {
  if (!models.length) return [];
  return models
    .map((model) => (Array.isArray(model.providerTools) ? model.providerTools : []))
    .reduce((shared, tools) => shared.filter((tool) => tools.includes(tool)));
}
