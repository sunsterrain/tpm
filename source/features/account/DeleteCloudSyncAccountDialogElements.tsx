import { Button } from "../../shared/ui/Button.tsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function DeleteAccountWarningBadge(props: StackProps) {
  return (
    <CenteredActions
      mx="auto"
      className="h-16 w-16"
      shrinkNone
      rounded="full"
      extraClassName="bg-red-100"
      {...props}
    />
  );
}

export function DeleteCloudSyncAccountDialogHeading(props: ComponentProps<typeof DialogHeading>) {
  return (
    <DialogHeading
      mt="3"
      mb="6"
      scale="lg"
      weight="bold"
      className="leading-6 text-red-600"
      {...props}
    />
  );
}

export function DeleteCloudSyncAccountConfirmInput(props: FieldProps) {
  return (
    <Field
      variant="ringed"
      layout="borderless"
      rounded="md"
      fullWidth
      fixedSize
      leading="sm6"
      lifted
      scaleSm="sm"
      className="max-w-[400px] mx-auto relative placeholder:text-gray-400 focus:ring-inset sm:py-1.5 min-h-[36px] max-h-[500px] dark:bg-zinc-600 dark:ring-gray-500 dark:focus:ring-blue-500"
      {...props}
    />
  );
}

export function DeleteColumn(props: StackProps) {
  return <Column align="center" justify="center" gap="2" textAlign="center" mt="8" {...props} />;
}

export function DeleteCloudSyncAccountConfirmButton(props: ButtonProps) {
  return (
    <Button
      variant="danger"
      rounded="md"
      weight="medium"
      layout="inlineCenter"
      focusRing
      transition="colors"
      scale="sm"
      padding="md"
      wrap="nowrap"
      disabledCursor
      spaceX="2"
      {...props}
    />
  );
}
