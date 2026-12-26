import type { Model } from "../../../../shared/types";
/** Whether a model is installed and the organisation has not switched it off. */
export function isModelAvailable(
  modelInfo: Model,
  { installedModels, orgModelSettings }: { installedModels: any; orgModelSettings: any },
) {
  return (
    !!modelInfo &&
    installedModels.some((installedModel: any) => installedModel.id === modelInfo.id) &&
    (!orgModelSettings || !!orgModelSettings[modelInfo.id])
  );
}

/**
 * Picks the model that writes chat titles: the preferred one, or the current model's cheap
 * fallback. Workspaces that only use managed keys can never pick a model they do not offer.
 */
export function chooseTitleModel({
  currentModel,
  preferredModel,
  cheapFallback,
  usesManagedKeysOnly,
  availability,
}: {
  currentModel: any;
  preferredModel: any;
  cheapFallback: any;
  usesManagedKeysOnly: any;
  availability: any;
}) {
  const fallbackModel = isModelAvailable(cheapFallback, availability)
    ? cheapFallback
    : currentModel;
  if (usesManagedKeysOnly) {
    return isModelAvailable(preferredModel, availability) ? preferredModel : fallbackModel;
  }
  return preferredModel || fallbackModel;
}

/** Picks the model side chats start with. */
export function chooseSideChatModel({
  currentModel,
  preferredModel,
  canChooseModel,
  usesManagedKeysOnly,
  availability,
}: {
  currentModel: any;
  preferredModel: any;
  canChooseModel: boolean;
  usesManagedKeysOnly: any;
  availability: any;
}) {
  if (!canChooseModel || !preferredModel) return currentModel;
  if (usesManagedKeysOnly && !isModelAvailable(preferredModel, availability)) return currentModel;
  return preferredModel;
}
