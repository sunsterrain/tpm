import type { Model } from "../../shared/types";

import { ModelList } from "./ModelList.tsx";

interface ModelProviderColumnProps {
  selectedModelID: any;
  setSelectedModelID: any;
  defaultModel: string | string[];
  modelsByProvider: Record<string, Model[]>;
  selectedProviderID: string;
  setUserInstalledModelIDs: (next: any) => void;
  setCustomModels: (nextStateOrUpdater: (previousCustomModels: any[]) => any[]) => void;
  managed?: boolean;
  modelsWithCustomParams: string[];
}

export function ModelProviderColumn({
  selectedModelID,
  setSelectedModelID,
  defaultModel,
  modelsByProvider,
  selectedProviderID,
  setUserInstalledModelIDs,
  setCustomModels,
  managed,
  modelsWithCustomParams,
}: ModelProviderColumnProps) {
  return (
    <div
      className={`flex flex-col w-full h-full flex-shrink-0 @[780px]:w-[320px] ${selectedModelID ? "hidden" : ""} ${selectedModelID ? "@[780px]:flex" : ""}`}
    >
      <ModelList
        selectedModelID={selectedModelID}
        onModelSelected={(event) => setSelectedModelID(event.id)}
        defaultModel={defaultModel}
        allModels={modelsByProvider[selectedProviderID] || []}
        onUpdateInstalledModelsOrder={(event) => {
          setUserInstalledModelIDs(event);
        }}
        onToggleModelInstalled={({ modelID, enabled }) => {
          setUserInstalledModelIDs((previousUserInstalledModelIDs: any) => {
            const remainingUserInstalledModelIDs = previousUserInstalledModelIDs.filter(
              (previousUserInstalledModelID: string) => previousUserInstalledModelID !== modelID,
            );
            return enabled
              ? [modelID, ...remainingUserInstalledModelIDs]
              : remainingUserInstalledModelIDs;
          });
        }}
        onDeleteModels={(event) => {
          const selectedIDs = new Set(event);
          setCustomModels((previousCustomModels) =>
            previousCustomModels.filter(
              (previousCustomModel) => !selectedIDs.has(previousCustomModel.id),
            ),
          );
          if (selectedIDs.has(selectedModelID)) {
            setSelectedModelID(null);
          }
        }}
        showMoreActionButtons={!managed && selectedProviderID === "all"}
        showToggleInstalled={!managed}
        showModelSettingIndicators={true}
        modelsWithCustomParams={modelsWithCustomParams}
        key={selectedProviderID}
      />
    </div>
  );
}
