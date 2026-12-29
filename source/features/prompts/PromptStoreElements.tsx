import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function PromptStoreSearchInput(props: FieldProps) {
  return (
    <Field
      variant="soft10"
      layout="filled"
      rounded="xl"
      fullWidth
      text="base"
      ps="10"
      pe="2"
      fullHeight
      className="grow"
      {...props}
    />
  );
}

export function PromptTagRow(props: ComponentProps<typeof Row>) {
  return (
    <Row padding="4" bordered line="grayMid" rounded="xl" gap="4" fullHeight fullWidth {...props} />
  );
}

export function StorePromptTitle(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} leading="5" lineClamp="1" scale="lg" weight="semibold" {...props} />;
}

export function PromptTagText(props: StackProps) {
  return (
    <WrappingRow
      align="center"
      gap="1"
      tone="body"
      textSize="xs"
      extraClassName="leading-5"
      {...props}
    />
  );
}

export function PromptStorePromptAddButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="inlineRow"
      gap="2"
      focusRing
      scale="sm"
      padding="compact"
      border
      tone="white"
      line="transparent"
      fill="greenStrong"
      shadow="sm"
      disabledFill="gray"
      className="h-fit hover:bg-green-600/80 active:bg-green-600/75 focus:ring-green-600"
      {...props}
    />
  );
}
