import { tooltip } from "../../../shared/ui/tooltip.ts";
import { useState } from "react";
import { PlusIcon } from "../../../shared/icons/PlusIcon.tsx";
import { PencilLineIcon } from "../../../shared/icons/PencilLineIcon.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { Field } from "../../../shared/ui/Field.tsx";
import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import type { MouseEventHandler, ComponentProps } from "react";

function ModelPresetNameEditorFrame(props: FieldProps) {
  return (
    <Field
      tone="strong"
      rounded="md"
      fullWidth
      text="sm"
      fill="clear"
      py="1"
      px="2"
      noBorder
      className="max-w-[220px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[--main-dark-popup-color]"
      {...props}
    />
  );
}

function ModelSettingsPresetRenameButton(props: ButtonProps) {
  return (
    <Button
      layout="rowCenter"
      tone="slateMuted"
      className="dark:text-slate-300 hover:text-slate-700 dark:hover:text-slate-100"
      {...props}
    />
  );
}

function ModelSettingsPresetSaveButton(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkSoft"
      layout="inlineRow"
      gap="1"
      scale="sm"
      className="focus-visible:outline-blue-600"
      {...props}
    />
  );
}

interface ModelPresetNameEditorProps {
  existingPreset: any;
  onSave: MouseEventHandler<HTMLButtonElement>;
  onRename: (name: string) => void;
}

export function ModelPresetNameEditor({
  existingPreset,
  onSave,
  onRename,
}: ModelPresetNameEditorProps) {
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
            <PencilLineIcon size="4" />
          </ModelSettingsPresetRenameButton>
        </>
      )}
    </Row>
  ) : (
    <ModelSettingsPresetSaveButton
      data-element-id="model-settings-preset-save-button"
      onClick={onSave}
    >
      <PlusIcon size="4" />
      <Trans id="n818DK" /* Save model preset */ />
    </ModelSettingsPresetSaveButton>
  );
}
