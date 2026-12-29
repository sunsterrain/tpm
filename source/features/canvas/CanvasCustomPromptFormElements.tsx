import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { ComponentProps } from "react";

export function EnterYourPromptRow(props: ComponentProps<typeof Row>) {
  return <Row h="9" fullWidth minZero gap="2" align="none" {...props} />;
}

export function EnterYourPromptField(props: FieldProps) {
  return (
    <Field
      tone="gray"
      rounded="md"
      grow
      fixedSize
      fill="clear"
      px="2"
      block
      noBorder
      minZero
      className="relative p-0 placeholder:text-gray-400 main-chat-input focus:ring-0"
      {...props}
    />
  );
}

export function SendRow(props: ComponentProps<typeof Row>) {
  return <Row justify="end" gap="2" noShrink align="none" {...props} />;
}

export function SendButton(props: ButtonProps) {
  return (
    <Button
      variant="primaryFlat"
      rounded="md"
      weight="semibold"
      layout="row"
      gap="1"
      scale="sm"
      padding="tight"
      wrap="nowrap"
      position="relative"
      className="focus:z-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500 dark:focus-visible:ring-offset-gray-900"
      {...props}
    />
  );
}

export function CustomPromptCancelButton(props: ButtonProps) {
  return <Button weight="semibold" scale="sm" tone="error" underlineOnHover {...props} />;
}
