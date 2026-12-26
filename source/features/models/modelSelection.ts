/** Models marked new that the user has neither installed nor dismissed. */
export const getNewModels = (models: any, dismissedModelIDs: any) =>
  models.filter(
    (model: any) => model.new && !model.installed && !dismissedModelIDs.includes(model.id),
  );

/** Drops IDs that no longer belong to a known model and keeps the order. */
export const keepKnownModelIDs = (modelIDs: string[], getModelInfo: (...args: any[]) => any) =>
  (Array.isArray(modelIDs) ? modelIDs : []).filter((modelID) => getModelInfo(modelID));

/** Puts the models that are not installed yet in front, without duplicates. */
export function installModelIDs(installedModelIDs: any, modelIDs: string[]) {
  const installed = installedModelIDs || [];
  const missing = modelIDs.filter((modelID: string) => !installed.includes(modelID));
  return missing.length ? [...missing, ...installed] : installed;
}

export const uninstallModelID = (installedModelIDs: any, modelID: string) =>
  installedModelIDs.filter((installedID: any) => installedID !== modelID);

export const dismissModelID = (dismissedModelIDs: any, modelID: string) =>
  Array.from(new Set([...(dismissedModelIDs || []), modelID]));

/** One model is saved as an ID, several as a list. */
export const toDefaultModel = (modelIDs: string[]) =>
  modelIDs.length === 1 ? modelIDs[0] : modelIDs;

export const getSelectedModels = (modelIDs: string[], getModelInfo: (...args: any[]) => any) =>
  (modelIDs || []).map((modelID: string) => getModelInfo(modelID)).filter(Boolean);

/** Provider tools (web search, code execution) that every model supports. */
export function getSharedProviderTools(models: any) {
  if (!models.length) return [];
  return models
    .map((model: any) => (Array.isArray(model.providerTools) ? model.providerTools : []))
    .reduce((shared: any, tools: any) => shared.filter((tool: any) => tools.includes(tool)));
}
