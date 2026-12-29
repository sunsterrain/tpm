import type { Model } from "../../shared/types";
import { Column } from "../../shared/ui/Column.tsx";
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
    <Column
      fullWidth
      fullHeight
      shrinkNone
      hidden={selectedModelID}
      displayAt780={selectedModelID ? "flex" : undefined}
      className="@[780px]:w-[320px]"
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
    </Column>
  );
}
