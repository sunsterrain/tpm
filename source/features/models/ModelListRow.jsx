import { LazyRenderContainer } from "../../shared/ui/LazyRenderContainer.jsx";
import { ModelsListModelItem } from "./ModelListElements.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { SelectableModelItem } from "./SelectableModelItem.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Handle } from "../../shared/ui/Dragging.jsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { tooltip } from "../../shared/ui/tooltip.ts";

function getRowState({ isSelectingMultiple, isChecked, showHandle, isOpen }) {
  if (isSelectingMultiple) return isChecked ? "selected" : "selectable";
  if (showHandle) return "draggable";
  return isOpen ? "selected" : "idle";
}

/** Checkbox shown while several models are being selected. */
function ModelRowCheckbox({ modelID, checked, setSelectedModelIDs }) {
  return (
    <LabeledCheckbox
      data-element-id="models-list-model-checkbox"
      id={`checkbox-${modelID}`}
      type="checkbox"
      checked={checked}
      containerClassName="relative z-10"
      onChange={() => {
        setSelectedModelIDs((previousIDs) => {
          const nextIDs = new Set(previousIDs);
          if (!nextIDs.delete(modelID)) nextIDs.add(modelID);
          return nextIDs;
        });
      }}
    />
  );
}

/** Switches a model on or off. The default model can't be switched off. */
function ModelInstalledToggle({
  modelInfo,
  isDefault,
  disabled,
  onToggleModelInstalled,
  translate,
}) {
  const isLockedDefault = isDefault && modelInfo.installed;
  return (
    <ConfigurableToggleSwitch
      data-element-id="models-list-model-installed-toggle"
      enabled={modelInfo.installed}
      setEnabled={() =>
        onToggleModelInstalled({ modelID: modelInfo.id, enabled: !modelInfo.installed })
      }
      locked={disabled || isLockedDefault}
      {...tooltip(
        isLockedDefault
          ? translate({ id: "t620--" /* You can't disable the default model */ })
          : null,
      )}
    />
  );
}

/** One model in the list, with its checkbox, details and on/off switch or drag handle. */
export function ModelListRow({
  showHandle,
  listeners,
  attributes,
  modelInfo,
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
  const isChecked = selectedModelIDs.has(modelInfo.id);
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
          state={getRowState({
            isSelectingMultiple,
            isChecked,
            showHandle,
            isOpen: selectedModelID === modelInfo.id,
          })}
        >
          {isSelectingMultiple ? (
            <ModelRowCheckbox
              modelID={modelInfo.id}
              checked={isChecked}
              setSelectedModelIDs={setSelectedModelIDs}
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
              <ModelInstalledToggle
                modelInfo={modelInfo}
                isDefault={defaultModelIDs.includes(modelInfo.id)}
                disabled={isSelectingMultiple || updateModelSettingLoading}
                onToggleModelInstalled={onToggleModelInstalled}
                translate={translate}
              />
            ) : null}
          </Row>
        </ModelsListModelItem>
      </LazyRenderContainer>
    </div>
  );
}
