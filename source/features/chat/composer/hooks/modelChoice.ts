import type { Model } from "../../../../shared/types";
/** Whether a model is installed and the organisation has not switched it off. */
export function isModelAvailable(
  modelInfo: Model | undefined,
  { installedModels, orgModelSettings }: { installedModels: Model[]; orgModelSettings: any },
) {
  return (
    !!modelInfo &&
    installedModels.some((installedModel) => installedModel.id === modelInfo.id) &&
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
  currentModel: Model & { isUsingFallbackModel?: boolean | undefined; };
  preferredModel?: Model;
  cheapFallback?: Model;
  usesManagedKeysOnly?: boolean;
  availability: { installedModels: Model[]; orgModelSettings: any };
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
  currentModel: Model & { isUsingFallbackModel?: boolean | undefined; };
  preferredModel?: Model;
  canChooseModel: boolean;
  usesManagedKeysOnly?: boolean;
  availability: { installedModels: Model[]; orgModelSettings: any };
}) {
  if (!canChooseModel || !preferredModel) return currentModel;
  if (usesManagedKeysOnly && !isModelAvailable(preferredModel, availability)) return currentModel;
  return preferredModel;
}
