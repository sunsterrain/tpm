import { tooltip } from "../../../shared/ui/tooltip.ts";
import { useState, type MouseEventHandler } from "react";
import { PlusIcon } from "../../../shared/icons/PlusIcon.tsx";
import { PencilLineIcon } from "../../../shared/icons/PencilLineIcon.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";

import { Button } from "../../../shared/ui/Button.tsx";
import { Field, type FieldProps } from "../../../shared/ui/Field.tsx";
import { LinkButton } from "../../../shared/ui/LinkButton.tsx";

function ModelPresetNameEditorFrame(props: FieldProps) {
  return (
    <Field
      className="text-slate-900 dark:text-white rounded-md w-full text-sm bg-transparent py-1 px-2 border-0 max-w-[220px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[--main-dark-popup-color]"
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
    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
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
          <span className="truncate">{existingPreset.name}</span>
          <Button
            className="flex items-center justify-center text-slate-500 dark:text-slate-300 hover:text-slate-700 dark:hover:text-slate-100"
            data-element-id="model-settings-preset-rename-button"
            type="button"
            {...tooltip(i18n._("Rename preset"))}
            onClick={() => {
              if (existingPreset) {
                setIsRenaming(true);
                setExistingPresetName(existingPreset.name || "");
              }
            }}
            aria-label={i18n._("Rename preset")}
          >
            <PencilLineIcon className="w-4 h-4" />
          </Button>
        </>
      )}
    </div>
  ) : (
    <LinkButton
      variant="linkSoft"
      className="inline-flex items-center gap-1 text-sm focus-visible:outline-blue-600"
      data-element-id="model-settings-preset-save-button"
      onClick={onSave}
    >
      <PlusIcon className="w-4 h-4" />
      <Trans id="Save model preset" />
    </LinkButton>
  );
}
