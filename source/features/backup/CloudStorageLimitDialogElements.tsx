import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { Label } from "../../shared/ui/Label.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function CloudStorageLimitBackButton(props: ButtonProps) {
  return (
    <Button layout="row" tone="body" hoverTone="strong" gap="1" scale="sm" w="fit" {...props} />
  );
}

export function StorageWarningTile(props: StackProps) {
  return (
    <Stack
      box="10"
      layout="row"
      align="center"
      justify="center"
      noShrink
      rounded="full"
      className="bg-orange-100 dark:bg-orange-900/30"
      {...props}
    />
  );
}

export function DontShowThisAgainLabel(props: StackProps) {
  return (
    <Label
      tone="soft"
      layout="row"
      align="center"
      gap="2"
      textSize="xs"
      fitWidth
      cursor="pointer"
      {...props}
    />
  );
}

export function CloudStorageLimitDontShowAgainCheckbox(props: FieldProps) {
  return (
    <Field
      rounded="sm"
      lineColor="slate"
      focusRing="blue"
      className="dark:border-slate-600 text-blue-600"
      {...props}
    />
  );
}
