/** Models marked new that the user has neither installed nor dismissed. */
export const getNewModels = (models, dismissedModelIDs) =>
  models.filter(
    (model) =>
      model.new && !model.installed && !dismissedModelIDs.includes(model.id),
  );

/** Drops IDs that no longer belong to a known model and keeps the order. */
export const keepKnownModelIDs = (modelIDs, getModelInfo) =>
  (Array.isArray(modelIDs) ? modelIDs : []).filter((modelID) =>
    getModelInfo(modelID),
  );

/** Puts the models that are not installed yet in front, without duplicates. */
export function installModelIDs(installedModelIDs, modelIDs) {
  const installed = installedModelIDs || [];
  const missing = modelIDs.filter((modelID) => !installed.includes(modelID));
  return missing.length ? [...missing, ...installed] : installed;
}

export const uninstallModelID = (installedModelIDs, modelID) =>
  installedModelIDs.filter((installedID) => installedID !== modelID);

export const dismissModelID = (dismissedModelIDs, modelID) =>
  Array.from(new Set([...(dismissedModelIDs || []), modelID]));

/** One model is saved as an ID, several as a list. */
export const toDefaultModel = (modelIDs) =>
  modelIDs.length === 1 ? modelIDs[0] : modelIDs;

export const getSelectedModels = (modelIDs, getModelInfo) =>
  (modelIDs || []).map((modelID) => getModelInfo(modelID)).filter(Boolean);

/** Provider tools (web search, code execution) that every model supports. */
export function getSharedProviderTools(models) {
  if (!models.length) return [];
  return models
    .map((model) =>
      Array.isArray(model.providerTools) ? model.providerTools : [],
    )
    .reduce((shared, tools) => shared.filter((tool) => tools.includes(tool)));
}
