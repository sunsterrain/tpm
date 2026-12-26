import { tooltip } from "../../../shared/ui/tooltip.ts";
import { useState } from "react";
import { PlusIcon } from "../../../shared/icons/PlusIcon.jsx";
import { PencilLineIcon } from "../../../shared/icons/PencilLineIcon.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Row } from "../../../shared/ui/Row.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import {
  ModelPresetNameEditorFrame,
  ModelSettingsPresetRenameButton,
  ModelSettingsPresetSaveButton,
} from "./ModelPresetNameEditorElements.jsx";

export function ModelPresetNameEditor({ existingPreset, onSave, onRename }) {
  const [isRenaming, setIsRenaming] = useState(false);
  const [existingPresetName, setExistingPresetName] = useState("");
  const handleBlur = () => {
    setIsRenaming(false);
    setExistingPresetName("");
  };
  return existingPreset ? (
    <Row gap="2" textSize="sm" tone="body">
      {isRenaming ? (
        <ModelPresetNameEditorFrame
          data-element-id="model-settings-preset-name-input"
          autoFocus={true}
          value={existingPresetName}
          onChange={(event) => {
            setExistingPresetName(event.target.value);
          }}
          onBlur={handleBlur}
          onKeyDown={(event) => {
            event.stopPropagation();
            if (event.key === "Enter") {
              const trimmedExistingPresetName = existingPresetName.trim();
              if (trimmedExistingPresetName) {
                onRename?.(trimmedExistingPresetName);
              }
              handleBlur();
              event.preventDefault();
              event.stopPropagation();
            }
            if (event.key === "Escape") {
              handleBlur();
              event.preventDefault();
              event.stopPropagation();
            }
          }}
        />
      ) : (
        <>
          <Text truncate>{existingPreset.name}</Text>
          <ModelSettingsPresetRenameButton
            data-element-id="model-settings-preset-rename-button"
            type="button"
            {...tooltip(
              i18n._({
                id: "D75sQI" /* Rename preset */,
              }),
            )}
            onClick={() => {
              if (existingPreset) {
                setIsRenaming(true);
                setExistingPresetName(existingPreset.name || "");
              }
            }}
            aria-label={i18n._({
              id: "D75sQI" /* Rename preset */,
            })}
          >
            <PencilLineIcon className="w-4 h-4" />
          </ModelSettingsPresetRenameButton>
        </>
      )}
    </Row>
  ) : (
    <ModelSettingsPresetSaveButton
      data-element-id="model-settings-preset-save-button"
      onClick={onSave}
    >
      <PlusIcon className="w-4 h-4" />
      <Trans id="n818DK" /* Save model preset */ />
    </ModelSettingsPresetSaveButton>
  );
}
