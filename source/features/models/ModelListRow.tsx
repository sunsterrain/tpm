import type { ComponentProps, Dispatch, HTMLAttributes, Key, SetStateAction } from "react";
import { LazyRenderContainer } from "../../shared/ui/LazyRenderContainer.tsx";

import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { SelectableModelItem } from "./SelectableModelItem.tsx";

import { Handle } from "../../shared/ui/Dragging.tsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import type { Model, Translate } from "../../shared/types";

const MODEL_ROW_STATE_CLASSES = {
  selected: "bg-slate-900/20 dark:bg-white/20",
  selectable: "text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-900",
  draggable: "border border-slate-200 dark:border-slate-700 shadow-sm cursor-grab",
  idle: "hover:bg-slate-900/10 dark:hover:bg-white/20",
};

interface GetRowStateInput {
  isSelectingMultiple: boolean;
  isChecked: boolean;
  showHandle: boolean;
  isOpen: boolean;
}

function getRowState({ isSelectingMultiple, isChecked, showHandle, isOpen }: GetRowStateInput) {
  if (isSelectingMultiple) return isChecked ? "selected" : "selectable";
  if (showHandle) return "draggable";
  return isOpen ? "selected" : "idle";
}

interface ModelRowCheckboxProps {
  modelID: string;
  checked: boolean;
  setSelectedModelIDs: Dispatch<SetStateAction<Set<string>>>;
}

/** Checkbox shown while several models are being selected. */
function ModelRowCheckbox({ modelID, checked, setSelectedModelIDs }: ModelRowCheckboxProps) {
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

interface ModelInstalledToggleProps {
  modelInfo: Model;
  isDefault: boolean;
  disabled: boolean;
  onToggleModelInstalled: (value: { modelID: string; enabled: boolean }) => void;
  translate: Translate;
}

/** Switches a model on or off. The default model can't be switched off. */
function ModelInstalledToggle({
  modelInfo,
  isDefault,
  disabled,
  onToggleModelInstalled,
  translate,
}: ModelInstalledToggleProps) {
  const isLockedDefault = isDefault && modelInfo.installed;
  return (
    <ConfigurableToggleSwitch
      data-element-id="models-list-model-installed-toggle"
      enabled={modelInfo.installed}
      setEnabled={() =>
        onToggleModelInstalled({ modelID: modelInfo.id, enabled: !modelInfo.installed })
      }
      locked={disabled || isLockedDefault}
      {...tooltip(isLockedDefault ? translate("You can't disable the default model") : null)}
    />
  );
}

interface ModelListRowProps {
  showHandle: boolean;
  listeners: Record<string, Function> | undefined;
  attributes: HTMLAttributes<HTMLDivElement>;
  modelInfo: Model;
  isSelectingMultiple: boolean;
  selectedModelIDs: Set<string>;
  selectedModelID: Key;
  setSelectedModelIDs: Dispatch<SetStateAction<Set<string>>>;
  selectsOnClick: boolean;
  onModelSelected: (event: Model) => void;
  isRecentlyReleased: boolean;
  defaultModelIDs: string[];
  showModelSettingIndicators: boolean;
  showCustomParamsIndicator: boolean;
  showLimitsIndicator: boolean;
  showToggleInstalled: boolean;
  onToggleModelInstalled: (value: { modelID: string; enabled: boolean }) => void;
  updateModelSettingLoading: boolean | undefined;
  translate: Translate;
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
}: ModelListRowProps) {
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
          <div
            className={`flex items-center relative space-x-2 ms-auto ${isSelectingMultiple ? "pointer-events-none" : ""}`}
          >
            {showHandle ? (
              <Handle className="w-5 h-5" />
            ) : showToggleInstalled ? (
              <ModelInstalledToggle
                modelInfo={modelInfo}
                isDefault={defaultModelIDs.includes(modelInfo.id)}
                disabled={(isSelectingMultiple || updateModelSettingLoading)!}
                onToggleModelInstalled={onToggleModelInstalled}
                translate={translate}
              />
            ) : null}
          </div>
        </ModelsListModelItem>
      </LazyRenderContainer>
    </div>
  );
}

type ModelsListModelItemProps = ComponentProps<"div"> & {
  state?: keyof typeof MODEL_ROW_STATE_CLASSES;
};

function ModelsListModelItem({ state = "idle", ...props }: ModelsListModelItemProps) {
  return (
    <div
      className={`flex items-center gap-4 relative rounded-xl px-2 py-1 transition-all ${MODEL_ROW_STATE_CLASSES[state]}`}
      {...props}
    />
  );
}
