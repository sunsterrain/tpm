import { Button } from "../../../shared/ui/Button.tsx";
import { Field } from "../../../shared/ui/Field.tsx";
import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import type { ComponentProps } from "react";

export function ModelPresetNameEditorFrame(props: FieldProps) {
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

export function ModelSettingsPresetRenameButton(props: ButtonProps) {
  return (
    <Button
      layout="rowCenter"
      tone="slateMuted"
      className="dark:text-slate-300 hover:text-slate-700 dark:hover:text-slate-100"
      {...props}
    />
  );
}

export function ModelSettingsPresetSaveButton(props: ComponentProps<typeof LinkButton>) {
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
