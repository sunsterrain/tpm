import type { CustomModel } from "../../shared/types";
import { ModelDetails } from "./ModelDetails.tsx";
import { defaultModelId } from "./modelDefaults.ts";
import { cloneValue } from "../../shared/utils/data.ts";
import { v4 as uuidv4 } from "uuid";
import { i18n } from "@lingui/core";
import type { ElementType } from "react";

/** "Name copy", then "Name copy (2)", "Name copy (3)" and so on. */
function getCopyTitle(title: string, customModels: CustomModel[]) {
  const baseTitle = title.replace(/ copy( \(\d+\))?$/, "");
  const copyTitlePattern = RegExp(`^${baseTitle} copy(?: \\((\\d+)\\))?$`);
  let lastCopyNumber = 0;
  customModels.forEach((customModel) => {
    const match = customModel.title.match(copyTitlePattern);
    if (match) lastCopyNumber = Math.max(lastCopyNumber, match[1] ? parseInt(match[1], 10) : 1);
  });
  return lastCopyNumber === 0 ? `${baseTitle} copy` : `${baseTitle} copy (${lastCopyNumber + 1})`;
}

interface SelectedModelDetailsProps {
  selectedModelID: string;
  setCustomModel: (value: null) => void;
  customModels: any[];
  setCustomModels: any;
  setSelectedModelID: (id: null) => void;
  setDefaultModel: (
    nextStateOrUpdater:
      | string
      | ((previousDefaultModel: any) => any[] | string)
      | ((previousDefaultModel: any) => any[]),
  ) => void;
  setUserInstalledModelIDs: (nextStateOrUpdater: (previousModelIDs: string[]) => string[]) => void;
  defaultModel: string | string[];
  modelsSettings: Record<string, any>;
  setModelsSettings: (nextStateOrUpdater: (previousModelsSettings: any) => any) => void;
  allModels: any[];
  managed?: boolean;
  enforceDefaultModel: boolean;
  canEditModelParameters: boolean;
  modelsWithCustomParams: string[];
  ModelInfoView: ElementType<any>;
  getModelInfo: (defaultModel: string) => any;
}

/** Details of the model picked in the list, with everything that can be done to it. */
export function SelectedModelDetails({
  selectedModelID,
  setCustomModel,
  customModels,
  setCustomModels,
  setSelectedModelID,
  setDefaultModel,
  setUserInstalledModelIDs,
  defaultModel,
  modelsSettings,
  setModelsSettings,
  allModels,
  managed,
  enforceDefaultModel,
  canEditModelParameters,
  modelsWithCustomParams,
  ModelInfoView,
  getModelInfo,
}: SelectedModelDetailsProps) {
  const ensureInstalled = () =>
    setUserInstalledModelIDs((previousModelIDs) =>
      previousModelIDs.includes(selectedModelID)
        ? previousModelIDs
        : [...previousModelIDs, selectedModelID],
    );
  const deleteModel = () => {
    setCustomModels((previousCustomModels: any) =>
      previousCustomModels.filter((customModel: any) => customModel.id !== selectedModelID),
    );
    setSelectedModelID(null);
  };
  const setAsDefault = () => {
    setDefaultModel(selectedModelID);
    ensureInstalled();
  };
  const toggleMultiDefault = () => {
    if (Array.isArray(defaultModel) && defaultModel.includes(selectedModelID)) {
      setDefaultModel((previousDefaultModel) => {
        if (!Array.isArray(previousDefaultModel)) return defaultModelId;
        const remainingModelIDs = previousDefaultModel.filter(
          (modelID) => modelID !== selectedModelID,
        );
        return remainingModelIDs.length === 0 ? [defaultModelId] : remainingModelIDs;
      });
    } else {
      setDefaultModel((previousDefaultModel) =>
        Array.isArray(previousDefaultModel)
          ? [...previousDefaultModel, selectedModelID]
          : [previousDefaultModel, selectedModelID],
      );
      ensureInstalled();
    }
  };
  const duplicateModel = () => {
    const originalModel = customModels.find((customModel) => customModel.id === selectedModelID);
    const copiedModel = {
      ...cloneValue(originalModel),
      title: getCopyTitle(originalModel.title, customModels),
      id: uuidv4(),
    };
    setCustomModels([...customModels, copiedModel]);
    setSelectedModelID(copiedModel.id);
    if (modelsSettings[originalModel.id]) {
      setModelsSettings((previousModelsSettings) => ({
        ...previousModelsSettings,
        [copiedModel.id]: { ...previousModelsSettings?.[originalModel.id] },
      }));
    }
  };
  return (
    <ModelDetails
      modelID={selectedModelID}
      onEdit={() => {
        setCustomModel(customModels.find((customModel) => customModel.id === selectedModelID));
      }}
      onDelete={deleteModel}
      onSetDefault={setAsDefault}
      onToggleMultiDefault={toggleMultiDefault}
      isDefault={
        Array.isArray(defaultModel)
          ? defaultModel.includes(selectedModelID)
          : defaultModel === selectedModelID
      }
      multiModelsSelected={Array.isArray(defaultModel) && defaultModel.length > 1}
      onDuplicate={duplicateModel}
      modelInfo={allModels.find((model) => model.id === selectedModelID)}
      showModelPricing={!managed}
      enforceDefaultModel={enforceDefaultModel}
      extraTabs={
        canEditModelParameters
          ? [
              {
                id: "parameters",
                label: i18n._({
                  id: "F18WP3" /* Parameters */,
                }),
                hasIndicator: modelsWithCustomParams.includes(selectedModelID),
                content: <ModelInfoView modelInfo={getModelInfo(selectedModelID)} />,
              },
            ]
          : []
      }
    />
  );
}
