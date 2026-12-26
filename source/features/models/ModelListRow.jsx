import { LazyRenderContainer } from "../../shared/ui/LazyRenderContainer.jsx";
import { ModelsListModelItem } from "./ModelListElements.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { SelectableModelItem } from "./SelectableModelItem.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Handle } from "../../shared/ui/Dragging.jsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { tooltip } from "../../shared/ui/tooltip.js";

function getModelListItemClassName({
  isSelectingMultiple,
  selectedModelIDs,
  modelInfo,
  showHandle,
  selectedModelID,
}) {
  if (isSelectingMultiple)
    return selectedModelIDs.has(modelInfo.id)
      ? "bg-slate-900/20 dark:bg-white/20"
      : "hover:bg-gray-100 text-gray-900 dark:text-white dark:hover:bg-zinc-900";
  if (showHandle) return "shadow-sm border border-slate-200 dark:border-slate-700 cursor-grab";
  if (selectedModelID === modelInfo.id) return "bg-slate-900/20 dark:bg-white/20";
  return " hover:bg-slate-900/10 dark:hover:bg-white/20";
}

/** One model in the list, with its checkbox, details and on/off switch or drag handle. */
export function ModelListRow({
  showHandle,
  listeners,
  attributes,
  modelInfo,
  itemClassName,
  isSelectingMultiple,
  selectedModelIDs,
  selectedModelID,
  setSelectedModelIDs,
  selectsOnClick,
  onModelSelected,
  isRecentlyReleased,
  defaultModelIDs,
  showModelSettingIndicators,
  showCustomParamsIndicator,
  showLimitsIndicator,
  showToggleInstalled,
  onToggleModelInstalled,
  updateModelSettingLoading,
  translate,
}) {
  return (
    <div
      {...(showHandle
        ? {
            ...listeners,
            ...attributes,
          }
        : {})}
    >
      <LazyRenderContainer minHeight={56}>
        <ModelsListModelItem
          data-element-id="models-list-model-item"
          data-element-key={modelInfo.id}
          className={joinClassNames(
            itemClassName,
            getModelListItemClassName({
              isSelectingMultiple,
              selectedModelIDs,
              modelInfo,
              showHandle,
              selectedModelID,
            }),
          )}
        >
          {isSelectingMultiple ? (
            <LabeledCheckbox
              data-element-id="models-list-model-checkbox"
              id={`checkbox-${modelInfo.id}`}
              type="checkbox"
              checked={selectedModelIDs.has(modelInfo.id)}
              containerClassName="relative z-10"
              onChange={() => {
                setSelectedModelIDs((previousState) => {
                  const previousStateSet = new Set(previousState);
                  if (previousState.has(modelInfo.id)) {
                    previousStateSet.delete(modelInfo.id);
                  } else {
                    previousStateSet.add(modelInfo.id);
                  }
                  return previousStateSet;
                });
              }}
            />
          ) : null}
          <SelectableModelItem
            selectsOnClick={selectsOnClick}
            isSelectingMultiple={isSelectingMultiple}
            onModelSelected={onModelSelected}
            modelInfo={modelInfo}
            isRecentlyReleased={isRecentlyReleased}
            defaultModelIDs={defaultModelIDs}
            showModelSettingIndicators={showModelSettingIndicators}
            showCustomParamsIndicator={showCustomParamsIndicator}
            showLimitsIndicator={showLimitsIndicator}
          />
          <Row position="relative" spaceX="2" ms="auto" clickThrough={isSelectingMultiple}>
            {showHandle ? (
              <Handle className="w-5 h-5" />
            ) : showToggleInstalled ? (
              <ConfigurableToggleSwitch
                data-element-id="models-list-model-installed-toggle"
                enabled={modelInfo.installed}
                setEnabled={() => {
                  if (modelInfo.installed) {
                    onToggleModelInstalled({
                      modelID: modelInfo.id,
                      enabled: false,
                    });
                  } else {
                    onToggleModelInstalled({
                      modelID: modelInfo.id,
                      enabled: true,
                    });
                  }
                }}
                locked={
                  isSelectingMultiple ||
                  updateModelSettingLoading ||
                  (defaultModelIDs.includes(modelInfo?.id) && modelInfo.installed)
                }
                {...tooltip(
                  defaultModelIDs.includes(modelInfo?.id) && modelInfo.installed
                    ? translate({
                        id: "t620--" /* You can't disable the default model */,
                      })
                    : null,
                )}
              />
            ) : null}
          </Row>
        </ModelsListModelItem>
      </LazyRenderContainer>
    </div>
  );
}
