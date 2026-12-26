import { Column } from "../../shared/ui/Column.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { ModelList } from "./ModelList.jsx";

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
}) {
  return (
    <Column
      fullWidth
      fullHeight
      shrinkNone
      className={joinClassNames(
        "@[780px]:w-[320px]",
        selectedModelID ? "@[780px]:flex hidden" : "",
      )}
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
          setUserInstalledModelIDs((previousUserInstalledModelIDs) => {
            const remainingUserInstalledModelIDs = previousUserInstalledModelIDs.filter(
              (previousUserInstalledModelID) => previousUserInstalledModelID !== modelID,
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
