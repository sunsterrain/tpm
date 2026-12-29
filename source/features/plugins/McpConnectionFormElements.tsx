import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { TextAreaField } from "../../shared/ui/TextAreaField.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function McpConnectionFields(props: StackProps) {
  return <Stack space="4" fullWidth maxWidth="xl" mx="auto" {...props} />;
}

export function McpFormHeading(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} scale="lg" weight="semibold" tone="grayStrongSoft" mb="4" {...props} />;
}

export function McpFormError(props: TextProps) {
  return (
    <Paragraph
      tone="dangerInk"
      fill="redSoft"
      line="redSoft"
      scale="sm"
      rounded="base"
      px="4"
      py="3"
      border
      {...props}
    />
  );
}

export function McpIconPreview(props: ComponentProps<"img">) {
  return (
    <img
      className="w-14 h-14 rounded-lg object-cover border border-slate-900/20 dark:border-white/20"
      {...props}
    />
  );
}

export function McpIconLabel(props: StackProps) {
  return (
    <Box
      tone="body"
      padding="4"
      rounded="lg"
      textSize="sm"
      bordered
      dashed
      className="border-slate-900/20 dark:border-white/20"
      {...props}
    />
  );
}

export function McpNewDescriptionText(props: FieldProps) {
  return (
    <TextAreaField
      variant="inset"
      scale="tall"
      rounded="lg"
      layout="plain"
      className="resize-y"
      {...props}
    />
  );
}

export function McpNewAdvancedToggle(props: ButtonProps) {
  return <Button layout="row" gap="2" scale="sm" focusOutline="none" {...props} />;
}

export function McpNewHeaderAddButton(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkHover"
      scale="sm"
      className="dark:hover:text-blue-300 focus:outline-none"
      {...props}
    />
  );
}

export function CallbackUrlText(props: TextProps) {
  return (
    <Text
      scale="xs"
      rounded="md"
      px="3"
      py="2"
      grow
      fill="grayDim"
      breakAll
      mono
      className="dark:text-gray-200"
      {...props}
    />
  );
}

export function McpConnectionActions(props: ComponentProps<typeof Row>) {
  return <Row justify="end" gap="3" pt="4" align="none" {...props} />;
}
