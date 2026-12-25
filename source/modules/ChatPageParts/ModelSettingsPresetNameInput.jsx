import { useState } from "react";
import "../ChatPage.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { PencilLineIcon } from "../ChatStorage.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
export function ModelSettingsPresetNameInput({
  existingPreset,
  onSave,
  onRename,
}) {
  const [isRenaming, setIsRenaming] = useState(false);
  const [existingPresetName, setExistingPresetName] = useState("");
  const handleBlur = () => {
    setIsRenaming(false);
    setExistingPresetName("");
  };
  return existingPreset ? (
    <Row gap="2" textSize="sm" tone="body">
      {isRenaming ? (
        <Field
          data-element-id="model-settings-preset-name-input"
          autoFocus={true}
          tone="strong"
          rounded="md"
          fullWidth
          text="sm"
          fill="clear"
          py="1"
          px="2"
          noBorder
          className="max-w-[220px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[--main-dark-popup-color]"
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
          <Button
            data-element-id="model-settings-preset-rename-button"
            type="button"
            layout="rowCenter"
            tone="slateMuted"
            className="dark:text-slate-300 hover:text-slate-700 dark:hover:text-slate-100"
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "D75sQI" /* Rename preset */,
            })}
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
          </Button>
        </>
      )}
    </Row>
  ) : (
    <LinkButton
      data-element-id="model-settings-preset-save-button"
      variant="linkSoft"
      layout="inlineRow"
      gap="1"
      scale="sm"
      className="focus-visible:outline-blue-600"
      onClick={onSave}
    >
      <PlusIcon className="w-4 h-4" />
      <Trans id="n818DK" /* Save model preset */ />
    </LinkButton>
  );
}
